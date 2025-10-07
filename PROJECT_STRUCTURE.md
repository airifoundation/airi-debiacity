# AIRI De-BiaCity - Project Structure & Quick Start

## 📁 File Organization

```
AIRI-De-BiaCity/
├── index.html              ⭐ Main application (open this file)
├── app.js                  JavaScript UI logic
├── bias-analyzer.js        ⭐ Core analysis engine
├── app.py                  Optional Python backend
├── requirements.txt        Python dependencies (optional)
├── README.md              ⭐ Complete documentation
├── TEACHING_GUIDE.md      ⭐ For educators
├── FAQ.md                 Common questions & troubleshooting
├── DEPLOYMENT.md          Hosting instructions
└── LICENSE                MIT License
```

**⭐ = Must-read files**

---

## 🚀 Quick Start (3 Minutes)

### Option 1: Double-Click & Go (Easiest)
1. Extract all files to a folder
2. Double-click `index.html`
3. Start analyzing! ✨

### Option 2: Local Server (Recommended)
```bash
# Navigate to folder
cd path/to/AIRI-De-BiaCity

# Start server (choose one):
python -m http.server 8000        # Python 3
python -m SimpleHTTPServer 8000   # Python 2
npx http-server                   # Node.js

# Open browser to:
http://localhost:8000
```

### Option 3: Deploy Free (5 Minutes)
```bash
# GitHub Pages:
1. Create GitHub repo
2. Upload all files
3. Settings > Pages > Enable
4. Done! Live at: https://yourusername.github.io/repo-name

# Netlify (Drag & Drop):
1. Go to netlify.com
2. Drag folder into browser
3. Instant deployment!
```

---

## 📖 Which File Do I Need?

### For Users:
- **Just want to use it?** → Open `index.html`
- **Need help?** → Read `FAQ.md`

### For Educators:
- **Teaching with this?** → Read `TEACHING_GUIDE.md`
- **Lesson plans?** → Check `TEACHING_GUIDE.md` section 2
- **Assessment ideas?** → See `TEACHING_GUIDE.md` section 5

### For Developers:
- **Understanding code?** → Start with `bias-analyzer.js`
- **Customizing?** → Edit `bias-analyzer.js` (bias database)
- **Adding backend?** → Use `app.py`
- **Deploying?** → Follow `DEPLOYMENT.md`

### For Everyone:
- **Full documentation** → `README.md`
- **Questions?** → `FAQ.md`

---

## 🎯 First-Time User Checklist

- [ ] Opened `index.html` in browser
- [ ] Clicked "Load Sample Text"
- [ ] Clicked "Analyze for Bias"
- [ ] Reviewed the heat map
- [ ] Read detailed explanations
- [ ] Tried rewriting with suggested alternatives
- [ ] Cleared and analyzed your own text

**If all working: You're ready to go! 🎉**

---

## 🎓 First-Time Educator Checklist

- [ ] Read `TEACHING_GUIDE.md` introduction
- [ ] Reviewed sample lesson plans
- [ ] Tested tool with sample texts
- [ ] Customized for your needs (optional)
- [ ] Prepared discussion prompts
- [ ] Created student handouts
- [ ] Set up deployment method for students

**Ready to teach! 📚**

---

## 💻 First-Time Developer Checklist

- [ ] Reviewed `bias-analyzer.js` structure
- [ ] Understood bias database format
- [ ] Read code comments
- [ ] Tested modifications locally
- [ ] Checked browser console for errors
- [ ] Reviewed `app.py` for backend ideas
- [ ] Read `DEPLOYMENT.md` for hosting

**Ready to customize! 🛠️**

---

## 🔧 Customization Guide

### Change Colors:
Edit `index.html` `<style>` section:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change these hex colors */
```

### Add Bias Words:
Edit `bias-analyzer.js`:
```javascript
high: [ // or moderate, low
    {
        words: ['your-bias-word'],
        category: 'Your Category',
        severity: 'high',
        explanation: 'Why this is biased...',
        alternatives: ['alternative1', 'alternative2']
    }
]
```

### Adjust Scoring:
Edit `bias-analyzer.js` in `calculateStatistics` function:
```javascript
const biasScore = Math.min(100, Math.round(
    (severityCounts.high * 15 +    // Adjust these
     severityCounts.moderate * 8 + // multipliers
     severityCounts.low * 3)
));
```

### Add Your Logo:
Insert in `index.html` header:
```html
<div class="header">
    <img src="your-logo.png" alt="Logo" style="height: 50px;">
    <h1>AIRI De-BiaCity</h1>
    ...
</div>
```

---

## 🐛 Troubleshooting Quick Reference

| Problem | Solution |
|---------|----------|
| Nothing happens | Check JavaScript is enabled |
| No colors in heatmap | Ensure all 3 files in same folder |
| Sample texts won't load | Verify `app.js` is loaded |
| Styles look broken | Open `index.html`, not other files |
| CORS errors (backend) | Install flask-cors: `pip install flask-cors` |

**See `FAQ.md` for detailed troubleshooting**

---

## 📊 Technical Specifications

### Frontend:
- **Languages**: HTML5, CSS3, JavaScript (ES6+)
- **Dependencies**: None (vanilla JavaScript)
- **Size**: ~100KB total
- **Browser Requirements**: Any modern browser (2019+)
- **Mobile**: Fully responsive

### Backend (Optional):
- **Language**: Python 3.8+
- **Framework**: Flask
- **Dependencies**: flask, flask-cors
- **Hosting**: Any Python-compatible platform

### Performance:
- **Analysis Speed**: Instant (<100ms for typical articles)
- **Text Length**: Optimized for up to 10,000 words
- **Memory**: Minimal (~5MB RAM)
- **Offline**: Fully functional without internet

---

## 🎁 What's Included?

### Complete Application:
✅ Fully functional bias detection tool
✅ 100+ bias patterns across 8 categories
✅ Visual heat map with color coding
✅ Detailed explanations for each pattern
✅ Neutral alternative suggestions
✅ Sample texts for demonstration
✅ Statistical dashboard
✅ Mobile-responsive design

### Documentation:
✅ Complete README with examples
✅ Teaching guide with lesson plans
✅ FAQ covering 50+ questions
✅ Deployment instructions
✅ Code comments throughout

### Educational Resources:
✅ Sample texts demonstrating bias
✅ Discussion prompts
✅ Assessment ideas
✅ Student worksheets
✅ Activity suggestions

### Optional Enhancements:
✅ Python backend starter
✅ Deployment configurations
✅ Customization examples

---

## 🌟 Key Features Summary

| Feature | Status | Location |
|---------|--------|----------|
| Real-time bias detection | ✅ Core | `bias-analyzer.js` |
| Visual heat map | ✅ Core | `index.html` |
| Detailed explanations | ✅ Core | `bias-analyzer.js` |
| Neutral alternatives | ✅ Core | `bias-analyzer.js` |
| Sample texts | ✅ Core | `app.js` |
| Statistical analysis | ✅ Core | `bias-analyzer.js` |
| Mobile responsive | ✅ Core | `index.html` |
| Offline capable | ✅ Core | All files |
| Privacy-preserving | ✅ Core | No server calls |
| Customizable | ✅ Core | Edit JS/CSS |
| Python backend | ⭐ Optional | `app.py` |
| Export results | 🔜 Roadmap | Future |
| Multiple languages | 🔜 Roadmap | Future |

✅ = Included | ⭐ = Optional | 🔜 = Planned

---

## 📈 Success Metrics

### For Students:
- Can identify 5+ types of biased language
- Understand how framing affects perception
- Critically evaluate news sources
- Write more objectively

### For Educators:
- Engaging classroom discussions
- Improved media literacy
- Student confidence in analysis
- Transfer to other contexts

### For Researchers:
- Consistent bias identification
- Comparative analysis capability
- Educational effectiveness studies
- Media ecosystem mapping

---

## 🤝 Getting Help

### Documentation:
1. **README.md** - Complete guide
2. **FAQ.md** - Common questions
3. **TEACHING_GUIDE.md** - Educator resources
4. **Code comments** - In-line documentation

### Community:
- Open GitHub issue for bugs
- Discussions for questions
- Contributions welcome!

### Self-Help:
- Check browser console (F12) for errors
- Try different browser
- Verify all files in same folder
- Review FAQ troubleshooting section

---

## 🎯 Next Steps

### After Setup:
1. **Test thoroughly** with various texts
2. **Customize** to your needs
3. **Share** with students/colleagues
4. **Contribute** improvements back

### For Deployment:
1. Choose hosting platform (see DEPLOYMENT.md)
2. Upload files
3. Test in production
4. Share URL with users

### For Development:
1. Fork repository
2. Make improvements
3. Test changes
4. Submit pull request

---

## 📚 Learning Path

### Beginners:
1. Use tool with sample texts
2. Read explanations carefully
3. Try rewriting examples
4. Analyze familiar news sources

### Intermediate:
1. Compare multiple sources
2. Analyze your own writing
3. Discuss findings with others
4. Create teaching materials

### Advanced:
1. Customize bias database
2. Add new categories
3. Integrate with other tools
4. Contribute improvements

---

## ✨ Pro Tips

### For Best Results:
- Use sample texts first to understand tool
- Consider context when evaluating results
- Compare multiple sources on same topic
- Focus on patterns, not individual words
- Remember: awareness > perfection

### For Teaching:
- Start with obvious examples
- Progress to subtle bias
- Encourage disagreement (respectfully)
- Connect to current events
- Model critical thinking

### For Development:
- Test in multiple browsers
- Keep mobile responsive
- Document your changes
- Share improvements
- Follow existing patterns

---

## 🎓 Academic Use

### Citation Format:
```
AIRI De-BiaCity. (2025). Linguistic Bias Detection Tool. 
[Software]. Retrieved from [your-url]
```

### Appropriate Use:
✅ Teaching media literacy
✅ Research on bias patterns
✅ Journalism training
✅ Critical thinking exercises
✅ Writing improvement

❌ Sole determinant of bias
❌ Replacement for human judgment
❌ Proof of deception
❌ Political weapon

---

## 🚀 Make It Yours

This is YOUR tool now. 

- Modify it
- Improve it
- Share it
- Teach with it
- Learn from it

**The code is open. The mission is clear. The impact is yours to make.**

---

**Questions? Check FAQ.md**
**Teaching? Read TEACHING_GUIDE.md**
**Deploying? See DEPLOYMENT.md**
**Everything else? README.md**

**Let's build a more media-literate world! 🌍**
