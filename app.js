// Main Application Logic for AIRI De-BiaCity

// Sample texts for demonstration
const sampleTexts = [
    {
        title: "News Headline with High Bias",
        text: "Radical extremists allegedly invaded the heartland yesterday, with thugs rioting in the streets. The regime denied the claims but admitted to using hardline tactics. Freedom fighters claim the terrorist propaganda is meant to suppress the controversial reform movement."
    },
    {
        title: "Neutral Alternative",
        text: "Armed opposition members entered the region yesterday. Protesters demonstrated in the streets. The government disputed the reports but confirmed using strict enforcement measures. Opposition members state the government messaging aims to counter the reform movement."
    },
    {
        title: "Immigration Reporting",
        text: "Illegal aliens continue to flood across the border in unprecedented numbers. Despite increased enforcement, the surge of migrants swarming into the country shows no signs of stopping, with some claiming asylum while others allegedly simply seek economic opportunity."
    },
    {
        title: "Business News",
        text: "Tech stocks unexpectedly plummeted today, surprising analysts who claim the market overreacted. However, some experts admit the controversial reforms may simply be necessary for long-term growth, despite the divisive nature of the proposed overhaul."
    }
];

let currentSampleIndex = 0;

// Load a sample text
function loadSample() {
    const sample = sampleTexts[currentSampleIndex];
    document.getElementById('textInput').value = sample.text;
    
    // Cycle through samples
    currentSampleIndex = (currentSampleIndex + 1) % sampleTexts.length;
    
    // Optional: show which sample was loaded
    showNotification(`Loaded: ${sample.title}`);
}

// Show notification (simple feedback)
function showNotification(message) {
    // Create notification element if it doesn't exist
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #667eea;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Main analysis function
function analyzeText() {
    const textInput = document.getElementById('textInput');
    const text = textInput.value.trim();
    
    if (!text) {
        alert('Please enter some text to analyze.');
        textInput.focus();
        return;
    }

    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').style.display = 'none';

    // Simulate processing time for better UX
    setTimeout(() => {
        const results = BiasAnalyzer.analyze(text);
        
        if (results) {
            displayResults(results);
        } else {
            alert('Analysis failed. Please check your input.');
        }

        document.getElementById('loading').style.display = 'none';
    }, 800);
}

// Display analysis results
function displayResults(results) {
    const { statistics, biasInstances, heatmap, overallAssessment } = results;

    // Update statistics
    document.getElementById('biasScore').textContent = statistics.biasScore;
    document.getElementById('biasCount').textContent = statistics.biasCount;
    document.getElementById('wordCount').textContent = statistics.wordCount;

    // Update bias level indicator
    const biasLevelContainer = document.getElementById('biasLevelContainer');
    const biasLevelClass = `bias-${statistics.biasLevel}`;
    const biasLevelText = statistics.biasLevel.charAt(0).toUpperCase() + statistics.biasLevel.slice(1);
    
    biasLevelContainer.innerHTML = `
        <p style="margin-top: 15px; color: #555; font-weight: 500;">
            Overall Bias Level: <span class="bias-level ${biasLevelClass}">${biasLevelText} Bias</span>
        </p>
        <p style="margin-top: 10px; color: #666; line-height: 1.6;">
            ${overallAssessment}
        </p>
    `;

    // Update severity breakdown
    if (biasInstances.length > 0) {
        biasLevelContainer.innerHTML += `
            <div style="margin-top: 15px; padding: 15px; background: white; border-radius: 10px;">
                <strong style="color: #333;">Severity Breakdown:</strong>
                <div style="margin-top: 10px;">
                    <span style="color: #d32f2f;">●</span> High: ${statistics.severityCounts.high} | 
                    <span style="color: #f57c00;">●</span> Moderate: ${statistics.severityCounts.moderate} | 
                    <span style="color: #fbc02d;">●</span> Low: ${statistics.severityCounts.low}
                </div>
            </div>
        `;
    }

    // Update heatmap
    document.getElementById('heatmap').innerHTML = heatmap;

    // Update detailed analysis
    displayDetailedAnalysis(biasInstances, statistics);

    // Show results
    document.getElementById('results').style.display = 'block';
    
    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Display detailed bias analysis
function displayDetailedAnalysis(biasInstances, statistics) {
    const detailsContainer = document.getElementById('biasDetails');
    
    if (biasInstances.length === 0) {
        detailsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #666;">
                <p style="font-size: 1.2em; margin-bottom: 10px;">✓ No significant bias indicators detected</p>
                <p>This text appears to use relatively neutral language. However, always consider context and framing.</p>
            </div>
        `;
        return;
    }

    // Group by category
    const categorized = {};
    biasInstances.forEach(instance => {
        if (!categorized[instance.category]) {
            categorized[instance.category] = [];
        }
        categorized[instance.category].push(instance);
    });

    let html = '';

    // Display by category
    Object.keys(categorized).sort().forEach(category => {
        const instances = categorized[category];
        const categoryColor = getCategoryColor(instances[0].severity);
        
        html += `
            <div style="margin-bottom: 25px;">
                <h4 style="color: #333; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 2px solid ${categoryColor};">
                    📌 ${category} (${instances.length})
                </h4>
        `;

        instances.forEach(instance => {
            const severityColor = getSeverityColor(instance.severity);
            html += `
                <div class="bias-item" style="border-left-color: ${severityColor};">
                    <div class="bias-item-header">
                        <span class="bias-word-label">"${escapeHtml(instance.word)}"</span>
                        <span class="bias-category" style="background: ${severityColor};">
                            ${instance.severity.toUpperCase()}
                        </span>
                    </div>
                    <div class="bias-explanation">
                        <strong>Why this matters:</strong> ${instance.explanation}
                    </div>
                    <div class="alternatives">
                        <strong>More neutral alternatives:</strong> ${instance.alternatives.join(', ')}
                    </div>
                    <div style="margin-top: 10px; font-size: 0.9em; color: #777; font-style: italic;">
                        Context: ${escapeHtml(instance.context)}
                    </div>
                </div>
            `;
        });

        html += '</div>';
    });

    detailsContainer.innerHTML = html;
}

// Get color for category header
function getCategoryColor(severity) {
    const colors = {
        high: '#d32f2f',
        moderate: '#f57c00',
        low: '#fbc02d'
    };
    return colors[severity] || '#667eea';
}

// Get color for severity badge
function getSeverityColor(severity) {
    const colors = {
        high: '#d32f2f',
        moderate: '#f57c00',
        low: '#fbc02d'
    };
    return colors[severity] || '#667eea';
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Clear all
function clearAll() {
    document.getElementById('textInput').value = '';
    document.getElementById('results').style.display = 'none';
    document.getElementById('textInput').focus();
}

// Keyboard shortcuts
document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    
    // Ctrl/Cmd + Enter to analyze
    textInput.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            analyzeText();
        }
    });

    // Add keyboard shortcut hint
    const label = document.querySelector('label[for="textInput"]');
    label.innerHTML += ' <span style="font-size: 0.85em; color: #888; font-weight: 400;">(Ctrl/Cmd + Enter to analyze)</span>';
});

// Export functionality (optional - for future enhancement)
function exportResults() {
    const resultsSection = document.getElementById('results');
    if (resultsSection.style.display === 'none') {
        alert('Please analyze some text first.');
        return;
    }
    
    // Could implement CSV/PDF export here
    alert('Export functionality coming soon!');
}

// Print-friendly view (optional)
function printResults() {
    window.print();
}

// Add print styles
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        body {
            background: white;
        }
        .button-group, .footer, .input-section {
            display: none;
        }
        .container {
            box-shadow: none;
        }
        .bias-word {
            border: 1px solid #333;
            padding: 2px 4px;
        }
    }
`;
document.head.appendChild(printStyles);
