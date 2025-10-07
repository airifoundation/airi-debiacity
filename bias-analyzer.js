// Comprehensive Bias Detection Engine
// Award-winning linguistic analysis system

const BiasAnalyzer = {
    // Extensive bias word database with severity levels and categories
    biasDatabase: {
        // Loaded language (HIGH severity)
        high: [
            {
                words: ['terrorist', 'terrorists', 'terrorism'],
                category: 'Loaded Labels',
                severity: 'high',
                explanation: 'Highly charged term that frames actors negatively. Often used selectively based on political alignment.',
                alternatives: ['militant', 'armed group', 'insurgent', 'attacker (describe specific action)']
            },
            {
                words: ['thug', 'thugs'],
                category: 'Loaded Labels',
                severity: 'high',
                explanation: 'Dehumanizing term with racial undertones, often applied inconsistently.',
                alternatives: ['protester', 'demonstrator', 'individual involved in violence', 'suspect']
            },
            {
                words: ['illegal alien', 'illegals'],
                category: 'Dehumanizing Language',
                severity: 'high',
                explanation: 'Dehumanizes immigrants and frames them as criminals. No human being is "illegal."',
                alternatives: ['undocumented immigrant', 'person without documentation', 'unauthorized immigrant']
            },
            {
                words: ['regime'],
                category: 'Political Framing',
                severity: 'high',
                explanation: 'Typically used for governments we oppose, while allies get "government" or "administration."',
                alternatives: ['government', 'administration', 'leadership']
            },
            {
                words: ['propaganda'],
                category: 'Loaded Labels',
                severity: 'high',
                explanation: 'Used to dismiss opposing viewpoints as false, while similar messaging from allies is "communications."',
                alternatives: ['messaging', 'communications', 'media campaign', 'information campaign']
            },
            {
                words: ['extremist', 'extremists', 'radical', 'radicals'],
                category: 'Loaded Labels',
                severity: 'high',
                explanation: 'Subjective terms that frame ideas or people as dangerously outside the mainstream.',
                alternatives: ['activist', 'advocate', 'far-left/far-right (if spectrum position needed)', 'describe specific positions']
            },
            {
                words: ['riots', 'rioting'],
                category: 'Event Framing',
                severity: 'high',
                explanation: 'Emphasizes chaos and delegitimizes protests. Often applied selectively.',
                alternatives: ['protest', 'demonstration', 'unrest (if violence occurred)', 'protest with incidents of violence']
            },
            {
                words: ['invasion', 'invade', 'invading', 'swarm', 'swarming', 'flood', 'flooding'],
                category: 'Dehumanizing Language',
                severity: 'high',
                explanation: 'Militaristic or pest metaphors dehumanize migrants and refugees.',
                alternatives: ['migration', 'arriving', 'seeking entry', 'large number of arrivals']
            },
            {
                words: ['cult'],
                category: 'Loaded Labels',
                severity: 'high',
                explanation: 'Dismissive term that delegitimizes religious or political groups.',
                alternatives: ['group', 'organization', 'movement', 'sect (if religious)']
            }
        ],

        // Moderate bias (MODERATE severity)
        moderate: [
            {
                words: ['allegedly', 'alleged', 'supposedly'],
                category: 'Hedging Language',
                severity: 'moderate',
                explanation: 'Can cast doubt on established facts or be used inconsistently across similar situations.',
                alternatives: ['according to', 'reported by', 'stated in court documents', 'be specific about source']
            },
            {
                words: ['freedom fighter', 'freedom fighters'],
                category: 'Loaded Labels',
                severity: 'moderate',
                explanation: '"One person\'s terrorist is another\'s freedom fighter." This romanticizes armed groups.',
                alternatives: ['rebel', 'insurgent', 'armed opposition', 'resistance fighter (if context appropriate)']
            },
            {
                words: ['admit', 'admits', 'admitted'],
                category: 'Framing Verbs',
                severity: 'moderate',
                explanation: 'Implies wrongdoing or reluctance. Compare to "said" or "stated."',
                alternatives: ['said', 'stated', 'acknowledged', 'confirmed']
            },
            {
                words: ['claim', 'claims', 'claimed'],
                category: 'Framing Verbs',
                severity: 'moderate',
                explanation: 'Casts doubt on statements. Often used selectively for those we disagree with.',
                alternatives: ['said', 'stated', 'reported', 'according to']
            },
            {
                words: ['innocent', 'innocent civilian', 'innocent civilians'],
                category: 'Emotive Language',
                severity: 'moderate',
                explanation: 'Implies some victims might be "guilty" and deserve harm.',
                alternatives: ['civilian', 'non-combatant', 'bystander']
            },
            {
                words: ['activist', 'activists'],
                category: 'Context-Dependent',
                severity: 'moderate',
                explanation: 'Can be used neutrally or pejoratively depending on political alignment.',
                alternatives: ['advocate', 'organizer', 'campaigner', 'member of [organization]']
            },
            {
                words: ['hardline', 'hard-line'],
                category: 'Political Framing',
                severity: 'moderate',
                explanation: 'Frames positions as inflexible or extreme. Often applied inconsistently.',
                alternatives: ['conservative', 'strict adherence to', 'uncompromising position on']
            },
            {
                words: ['militant', 'militants'],
                category: 'Loaded Labels',
                severity: 'moderate',
                explanation: 'Can be used neutrally but often carries negative connotations.',
                alternatives: ['armed member', 'fighter', 'combatant', 'soldier (if appropriate)']
            },
            {
                words: ['pro-life', 'pro-choice'],
                category: 'Political Framing',
                severity: 'moderate',
                explanation: 'Self-selected terms that frame debate favorably. Neither side is "anti-life" or "anti-choice."',
                alternatives: ['abortion rights supporter/opponent', 'supports/opposes abortion access']
            },
            {
                words: ['welfare queen', 'welfare state'],
                category: 'Loaded Labels',
                severity: 'moderate',
                explanation: 'Pejorative framing of social support systems.',
                alternatives: ['social safety net', 'public assistance recipient', 'social programs']
            },
            {
                words: ['elites', 'elite'],
                category: 'Political Framing',
                severity: 'moderate',
                explanation: 'Often used to create in-group/out-group dynamics and dismiss expertise.',
                alternatives: ['leaders', 'decision-makers', 'those with power/wealth', 'experts']
            },
            {
                words: ['deny', 'denies', 'denied'],
                category: 'Framing Verbs',
                severity: 'moderate',
                explanation: 'Can imply guilt or refusal to accept truth.',
                alternatives: ['said', 'stated', 'disputed', 'disagreed with']
            }
        ],

        // Subtle bias (LOW severity)
        low: [
            {
                words: ['just', 'simply', 'merely', 'only'],
                category: 'Minimizing Language',
                severity: 'low',
                explanation: 'Can minimize significance or dismiss concerns.',
                alternatives: ['remove word or be specific about limitations']
            },
            {
                words: ['but', 'however'],
                category: 'Contrastive Language',
                severity: 'low',
                explanation: 'Everything before "but" can be dismissed. Creates false equivalence.',
                alternatives: ['and', 'additionally', 'separate into two sentences']
            },
            {
                words: ['despite', 'in spite of'],
                category: 'Contrastive Language',
                severity: 'low',
                explanation: 'Can create unexpected contrast that reinforces stereotypes.',
                alternatives: ['and', 'while also', 'reconsider if contrast is necessary']
            },
            {
                words: ['surprisingly', 'unexpected', 'unexpectedly'],
                category: 'Assumption Language',
                severity: 'low',
                explanation: 'Reveals assumptions about what is "normal" or expected.',
                alternatives: ['remove word or explain why it\'s surprising']
            },
            {
                words: ['both sides', 'both-sides'],
                category: 'False Balance',
                severity: 'low',
                explanation: 'Creates false equivalence between unequal positions or facts vs. opinions.',
                alternatives: ['describe specific positions', 'avoid false balance']
            },
            {
                words: ['narrative', 'narratives'],
                category: 'Framing Language',
                severity: 'low',
                explanation: 'Can delegitimize perspectives by framing them as mere "stories" vs. facts.',
                alternatives: ['perspective', 'account', 'description', 'explanation']
            },
            {
                words: ['controversial', 'divisive'],
                category: 'Opinion Language',
                severity: 'low',
                explanation: 'Vague terms that avoid specifying who finds something controversial or why.',
                alternatives: ['opposed by', 'supported by', 'debated regarding', 'be specific']
            },
            {
                words: ['surge', 'skyrocket', 'plummet', 'soar'],
                category: 'Sensational Language',
                severity: 'low',
                explanation: 'Dramatic language that may exaggerate scale of change.',
                alternatives: ['increase', 'decrease', 'rise', 'fall (with specific numbers)']
            },
            {
                words: ['reform', 'overhaul'],
                category: 'Value-Laden Language',
                severity: 'low',
                explanation: 'Implies positive change. One person\'s "reform" is another\'s "radical change."',
                alternatives: ['change', 'modification', 'revision', 'restructuring']
            },
            {
                words: ['heartland', 'real america', 'real americans'],
                category: 'Othering Language',
                severity: 'low',
                explanation: 'Implies some Americans are more "real" or authentic than others.',
                alternatives: ['rural areas', 'specific region/state', 'voters in [location]']
            }
        ]
    },

    // Initialize the analyzer
    init() {
        this.allBiasWords = this.buildWordMap();
    },

    // Build a comprehensive word map for quick lookup
    buildWordMap() {
        const wordMap = new Map();
        
        ['high', 'moderate', 'low'].forEach(severity => {
            this.biasDatabase[severity].forEach(entry => {
                entry.words.forEach(word => {
                    wordMap.set(word.toLowerCase(), {
                        category: entry.category,
                        severity: entry.severity,
                        explanation: entry.explanation,
                        alternatives: entry.alternatives
                    });
                });
            });
        });
        
        return wordMap;
    },

    // Main analysis function
    analyze(text) {
        if (!text || text.trim().length === 0) {
            return null;
        }

        const words = this.tokenize(text);
        const biasInstances = this.detectBias(text, words);
        const stats = this.calculateStatistics(words, biasInstances);
        const heatmap = this.generateHeatmap(text, biasInstances);

        return {
            originalText: text,
            statistics: stats,
            biasInstances: biasInstances,
            heatmap: heatmap,
            overallAssessment: this.assessOverallBias(stats)
        };
    },

    // Tokenize text into words
    tokenize(text) {
        return text.toLowerCase()
            .replace(/[^\w\s-]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 0);
    },

    // Detect bias in text
    detectBias(originalText, words) {
        const instances = [];
        const lowerText = originalText.toLowerCase();
        
        // Check each word and phrase in our database
        this.allBiasWords.forEach((info, biasWord) => {
            const regex = new RegExp(`\\b${this.escapeRegex(biasWord)}\\b`, 'gi');
            let match;
            
            while ((match = regex.exec(originalText)) !== null) {
                instances.push({
                    word: match[0],
                    position: match.index,
                    category: info.category,
                    severity: info.severity,
                    explanation: info.explanation,
                    alternatives: info.alternatives,
                    context: this.extractContext(originalText, match.index, match[0].length)
                });
            }
        });

        // Sort by position
        return instances.sort((a, b) => a.position - b.position);
    },

    // Extract context around a bias word
    extractContext(text, position, length) {
        const start = Math.max(0, position - 50);
        const end = Math.min(text.length, position + length + 50);
        let context = text.substring(start, end);
        
        if (start > 0) context = '...' + context;
        if (end < text.length) context = context + '...';
        
        return context;
    },

    // Escape special regex characters
    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },

    // Calculate statistics
    calculateStatistics(words, biasInstances) {
        const wordCount = words.length;
        const biasCount = biasInstances.length;
        
        const severityCounts = {
            high: biasInstances.filter(i => i.severity === 'high').length,
            moderate: biasInstances.filter(i => i.severity === 'moderate').length,
            low: biasInstances.filter(i => i.severity === 'low').length
        };

        // Calculate bias score (0-100)
        const biasScore = Math.min(100, Math.round(
            (severityCounts.high * 15 + 
             severityCounts.moderate * 8 + 
             severityCounts.low * 3) / Math.max(1, wordCount / 10)
        ));

        // Categorize bias level
        let biasLevel;
        if (biasScore < 20) {
            biasLevel = 'low';
        } else if (biasScore < 50) {
            biasLevel = 'moderate';
        } else {
            biasLevel = 'high';
        }

        // Category breakdown
        const categoryCount = {};
        biasInstances.forEach(instance => {
            categoryCount[instance.category] = (categoryCount[instance.category] || 0) + 1;
        });

        return {
            wordCount,
            biasCount,
            biasScore,
            biasLevel,
            severityCounts,
            categoryCount,
            biasPercentage: wordCount > 0 ? ((biasCount / wordCount) * 100).toFixed(2) : 0
        };
    },

    // Generate heatmap HTML
    generateHeatmap(text, biasInstances) {
        if (biasInstances.length === 0) {
            return text;
        }

        let html = '';
        let lastIndex = 0;

        biasInstances.forEach(instance => {
            // Add text before bias word
            html += this.escapeHtml(text.substring(lastIndex, instance.position));
            
            // Add highlighted bias word
            const severityClass = `bias-${instance.severity}-word`;
            const tooltip = `${instance.category}: ${instance.explanation}`;
            html += `<span class="bias-word ${severityClass}" title="${this.escapeHtml(tooltip)}">${this.escapeHtml(instance.word)}</span>`;
            
            lastIndex = instance.position + instance.word.length;
        });

        // Add remaining text
        html += this.escapeHtml(text.substring(lastIndex));

        return html;
    },

    // Escape HTML for display
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // Assess overall bias
    assessOverallBias(stats) {
        const { biasScore, biasLevel, severityCounts } = stats;
        
        let assessment = '';
        
        if (biasLevel === 'low') {
            assessment = 'The text shows minimal linguistic bias. While some bias indicators are present, they are minor and may be appropriate in context.';
        } else if (biasLevel === 'moderate') {
            assessment = 'The text contains moderate levels of biased language. Consider reviewing word choices and framing to present information more neutrally.';
        } else {
            assessment = 'The text exhibits high levels of linguistic bias. Significant revision is recommended to present information more objectively.';
        }

        if (severityCounts.high > 0) {
            assessment += ` Special attention should be given to ${severityCounts.high} high-severity bias indicator${severityCounts.high > 1 ? 's' : ''}.`;
        }

        return assessment;
    }
};

// Initialize on load
BiasAnalyzer.init();
