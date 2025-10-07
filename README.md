# AIRI De-BiaCity

**Advanced AI-Powered Linguistic Bias Detection for Media & Text Analysis**

A free, open-source web application designed for educators, students, journalists, and critical thinkers to identify and understand linguistic bias in text.

![License](https://img.shields.io/badge/license-MIT-blue)
![No Cost](https://img.shields.io/badge/cost-FREE-green)
![Privacy](https://img.shields.io/badge/privacy-100%25%20local-success)

---

## 🎯 Why AIRI De-BiaCity?

Unlike other bias detection tools, AIRI De-BiaCity is:
- **100% Free**: No API costs, no subscriptions, no hidden fees
- **Privacy-First**: All analysis happens in your browser—no data sent to servers
- **Academically Rigorous**: Built on linguistic research and framing theory
- **Educational**: Explains WHY words carry bias, not just flagging them
- **Comprehensive**: Analyzes 100+ bias patterns across multiple categories
- **Classroom-Ready**: Perfect for media literacy and critical thinking courses

---

## ✨ Features

### Core Capabilities
- **Real-Time Bias Detection**: Instant analysis of text for linguistic bias
- **Visual Heat Map**: Color-coded highlighting of bias indicators by severity
- **Detailed Explanations**: Learn WHY each word or phrase may introduce bias
- **Neutral Alternatives**: Get suggestions for more objective language
- **Multi-Level Analysis**: High, moderate, and low severity classifications
- **Category Breakdown**: Understand types of bias (loaded labels, framing verbs, etc.)
- **Bias Score**: Quantitative measure (0-100) of overall bias level

### Educational Features
- **Sample Texts**: Pre-loaded examples demonstrating different bias types
- **Context Awareness**: Shows bias words within their surrounding text
- **Statistical Dashboard**: Word count, bias percentage, severity distribution
- **No Technical Knowledge Required**: Simple, intuitive interface

---

## 🚀 Quick Start

### Option 1: Instant Use (No Installation)
1. Simply open `index.html` in any modern web browser
2. That's it! The tool works entirely offline.

### Option 2: Local Web Server (Recommended for Development)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx http-server

# Then open: http://localhost:8000
```

### Option 3: Deploy for Free
The tool can be hosted on any static hosting service at **zero cost**:

- **GitHub Pages**: 
  1. Create a repo
  2. Upload all files
  3. Enable GitHub Pages in settings
  4. Your site: `https://yourusername.github.io/repo-name`

- **Netlify/Vercel**: 
  1. Drag and drop the folder
  2. Get instant deployment
  3. Free custom domain support

- **Cloudflare Pages**: 
  1. Connect your Git repo
  2. Automatic deployment
  3. Global CDN included

---

## 📚 How It Works

### Detection Categories

**1. Loaded Labels** (High Severity)
- Examples: "terrorist," "thug," "regime," "propaganda"
- Why: These terms carry heavy emotional or political connotations
- Impact: Frames subjects negatively or positively based on political alignment

**2. Framing Verbs** (Moderate Severity)
- Examples: "admits," "claims," "denies"
- Why: Implies credibility or lack thereof
- Impact: Can cast doubt selectively on certain sources

**3. Dehumanizing Language** (High Severity)
- Examples: "illegal aliens," "invasion," "swarm"
- Why: Uses pest/military metaphors for people
- Impact: Reduces empathy and justifies harsh treatment

**4. Emotive Language** (Moderate Severity)
- Examples: "innocent civilians," "freedom fighters"
- Why: Appeals to emotion rather than fact
- Impact: Manipulates emotional response

**5. Hedging Language** (Moderate Severity)
- Examples: "allegedly," "supposedly"
- Why: May cast unwarranted doubt
- Impact: Applied inconsistently based on source credibility

**6. Political Framing** (Varies)
- Examples: "pro-life/pro-choice," "elites," "hardline"
- Why: Uses politically charged terminology
- Impact: Reveals or reinforces political stance

**7. Sensational Language** (Low Severity)
- Examples: "surge," "plummet," "skyrocket"
- Why: Exaggerates magnitude of change
- Impact: Makes normal fluctuations seem dramatic

**8. Minimizing Language** (Low Severity)
- Examples: "just," "simply," "merely"
- Why: Downplays significance
- Impact: Can dismiss legitimate concerns

---

## 🎓 Educational Use Cases

### For Instructors
- **Media Literacy Courses**: Analyze news articles for bias
- **Journalism Classes**: Train students to write objectively
- **Critical Thinking**: Teach evaluation of source credibility
- **English/Composition**: Improve neutral writing skills
- **Political Science**: Study framing and messaging strategies
- **Research Methods**: Understand linguistic bias in studies

### Classroom Activities
1. **Compare Headlines**: Analyze how different outlets frame the same story
2. **Bias Before/After**: Rewrite biased text neutrally, then compare scores
3. **Debate Preparation**: Analyze your own arguments for hidden bias
4. **News Curation**: Evaluate social media posts for bias patterns
5. **Historical Analysis**: Examine how language around events has changed

### Sample Analysis Prompts
- "How does this headline frame the event differently than others?"
- "What assumptions does this language reveal?"
- "How might different communities react to this wording?"
- "What would completely neutral coverage look like?"

---

## 🔬 Technical Details

### Architecture
- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Analysis Engine**: Custom linguistic pattern matching
- **Database**: 100+ bias indicators with severity levels
- **Performance**: Client-side processing, instant results
- **Compatibility**: Works in all modern browsers (Chrome, Firefox, Safari, Edge)

### Bias Database Structure
```javascript
{
    words: ['terrorist', 'terrorists'],
    category: 'Loaded Labels',
    severity: 'high',
    explanation: 'Why this is biased...',
    alternatives: ['militant', 'armed group', ...]
}
```

### No Dependencies
- Zero external libraries required
- No API calls or internet connection needed after loading
- Completely self-contained
- Works offline

---

## 🔒 Privacy & Security

- **100% Client-Side**: All processing happens in your browser
- **No Data Collection**: We never see or store your text
- **No Tracking**: No analytics, cookies, or third-party scripts
- **No Account Required**: Use instantly without registration
- **Offline Capable**: Download and use without internet

---

## 📖 Understanding Bias

### What is Linguistic Bias?
Linguistic bias occurs when word choice, framing, or sentence structure influences how information is perceived, often unconsciously.

### Types of Bias
1. **Selection Bias**: Which facts are included/excluded
2. **Omission Bias**: What context is missing
3. **Placement Bias**: Where information appears
4. **Labeling Bias**: What terms describe subjects
5. **Spin**: Tone and emphasis in presentation

### Important Notes
- **Bias isn't always intentional**: Writers may unconsciously use loaded language
- **Context matters**: Some "biased" words may be appropriate in certain contexts
- **Neutrality is hard**: Even "objective" language can carry subtle bias
- **Use judgment**: This tool identifies patterns—you must evaluate their appropriateness

---

## 🛠️ Customization

### Adding Your Own Bias Words
Edit `bias-analyzer.js` and add entries to the appropriate severity level:

```javascript
{
    words: ['your-bias-word'],
    category: 'Your Category',
    severity: 'moderate',
    explanation: 'Why this is problematic...',
    alternatives: ['alternative1', 'alternative2']
}
```

### Adjusting Sensitivity
Modify the scoring algorithm in `bias-analyzer.js`:
```javascript
const biasScore = Math.min(100, Math.round(
    (severityCounts.high * 15 +    // Adjust multipliers
     severityCounts.moderate * 8 + 
     severityCounts.low * 3) / Math.max(1, wordCount / 10)
));
```

### Styling
All styles are in `index.html` within `<style>` tags. Customize colors, fonts, and layout as needed.

---

## 🌐 Optional: Python Backend (Advanced)

For those who want to extend functionality with machine learning, here's a Flask backend starter:

```python
# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    text = data.get('text', '')
    
    # Your advanced analysis here
    # Could integrate: sentiment analysis, ML models, etc.
    
    return jsonify({
        'status': 'success',
        'results': {}
    })

if __name__ == '__main__':
    app.run(debug=True)
```

Install dependencies:
```bash
pip install flask flask-cors
python app.py
```

---

## 📊 Limitations

### What This Tool Does
✅ Identifies common linguistic bias patterns
✅ Explains why certain language may be problematic
✅ Suggests neutral alternatives
✅ Helps develop critical reading skills

### What This Tool Doesn't Do
❌ Determine absolute truth or falsehood
❌ Replace human judgment and context evaluation
❌ Understand sarcasm, irony, or cultural nuance
❌ Evaluate factual accuracy of content
❌ Catch all possible forms of bias

### Best Used With
- Critical thinking and context evaluation
- Multiple source comparison
- Understanding of subject matter
- Recognition that neutrality is aspirational

---

## 🤝 Contributing

This is an open educational resource. Ways to contribute:

1. **Add More Bias Words**: Submit patterns you've noticed
2. **Improve Explanations**: Make them clearer for students
3. **Translate**: Make it accessible in other languages
4. **Create Lesson Plans**: Share teaching materials
5. **Report Issues**: Help us improve accuracy

### Contribution Guidelines
- Focus on educational value
- Provide clear explanations
- Include academic sources when possible
- Keep it apolitical and objective
- Maintain the free, privacy-first ethos

---

## 📜 License

MIT License - Use freely for any purpose, including commercial and educational.

---

## 🎯 Roadmap

Future enhancements (community-driven):
- [ ] Multilingual support (Spanish, French, etc.)
- [ ] Export analysis as PDF/CSV
- [ ] Browser extension version
- [ ] Comparative analysis (multiple texts side-by-side)
- [ ] Historical bias trends in media
- [ ] Integration with fact-checking databases
- [ ] Mobile app version
- [ ] Teacher dashboard for classroom use

---

## 💡 Tips for Effective Use

1. **Analyze Multiple Sources**: Compare how different outlets frame the same story
2. **Check Context**: Consider whether flagged words are appropriate for the situation
3. **Look for Patterns**: Consistent bias indicators suggest systemic framing
4. **Consider Absence**: What voices or perspectives are missing?
5. **Use as a Starting Point**: Let the tool spark deeper critical analysis

---

## 📧 Support

- **Issues**: Open a GitHub issue
- **Questions**: Check the FAQ section
- **Feedback**: We'd love to hear how you're using this tool

---

## 🙏 Acknowledgments

Built on research in:
- Framing theory (Goffman, Entman)
- Critical discourse analysis (Fairclough, van Dijk)
- Media bias research (FAIR, Media Matters, Pew Research)
- Linguistic studies on loaded language

Designed for educators, by someone who cares about media literacy.

---

## 🌟 Make It Better

If this tool helps you or your students, consider:
- Starring the repository
- Sharing with other educators
- Contributing improvements
- Creating teaching materials
- Citing in academic work

**Together, we can build more critical, thoughtful consumers of media.**

---

**Built with ❤️ for education, journalism, and critical thinking**

*No AI was used to generate bias patterns—all based on linguistic research and media analysis*
