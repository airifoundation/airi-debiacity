# AIRI De-BiaCity - FAQ & Troubleshooting

## Frequently Asked Questions

### General Questions

**Q: Does this really cost nothing to use?**
A: Yes! 100% free. No API costs, no subscriptions, no hidden fees. It runs entirely in your browser.

**Q: Is my data private?**
A: Absolutely. All analysis happens in your browser. No text is sent to any server. No tracking, no data collection.

**Q: Do I need to install anything?**
A: No. Just open `index.html` in any modern web browser. It works offline too.

**Q: What browsers are supported?**
A: Chrome, Firefox, Safari, Edge, and any modern browser from the last 5 years.

**Q: Can I use this on my phone/tablet?**
A: Yes! The interface is fully responsive and works on mobile devices.

---

### Educational Use

**Q: Is this appropriate for high school students?**
A: Yes! It's designed for educational use from high school through university level.

**Q: Can I use this for my research/thesis?**
A: Absolutely. It's an open educational tool. Please cite it appropriately.

**Q: How accurate is the bias detection?**
A: It identifies linguistic patterns associated with bias based on research. However, it's a teaching tool—human judgment and context are essential.

**Q: Why doesn't it flag [specific word]?**
A: Our database focuses on well-documented bias patterns. You can easily add your own words by editing `bias-analyzer.js`.

**Q: Can this detect all types of bias?**
A: No. It focuses on linguistic/framing bias. It doesn't detect:
- Selection bias (what's included/omitted)
- Visual bias (images, layout)
- Factual inaccuracies
- Statistical manipulation
- Contextual bias

---

### Technical Questions

**Q: Why isn't the Python backend required?**
A: The core functionality is JavaScript-based and works perfectly without a backend. The Python option is for advanced features like ML analysis.

**Q: Can I modify the bias word list?**
A: Yes! Edit `bias-analyzer.js` and add your entries following the existing format.

**Q: How do I adjust the sensitivity?**
A: Modify the scoring multipliers in the `calculateStatistics` function in `bias-analyzer.js`.

**Q: Can this analyze non-English text?**
A: Currently English only, but the codebase is designed to support additional languages. Contributions welcome!

**Q: How large of a text can I analyze?**
A: No hard limit, but very long texts (50,000+ words) may slow down. For best performance, analyze articles/sections rather than entire books.

---

### Usage Questions

**Q: What's a "good" bias score?**
A: 
- 0-20: Low bias (typical of neutral reporting)
- 20-50: Moderate bias (review word choices)
- 50+: High bias (significant revision recommended)

Remember: context matters. Opinion pieces naturally score higher.

**Q: Should I aim for zero bias?**
A: Not necessarily. Some contexts (editorials, advocacy) appropriately use stronger language. The goal is awareness, not mechanical neutrality.

**Q: Why did my objective article score high?**
A: Check if:
- You're quoting biased sources
- Using field-specific jargon flagged as loaded
- Context makes flagged words appropriate
The tool identifies patterns—you determine appropriateness.

**Q: Can I compare two articles?**
A: Currently you analyze them separately. Side-by-side comparison is on the roadmap!

---

### Deployment Questions

**Q: How do I host this for my class?**
A: Easiest options:
1. GitHub Pages (free, 5 minutes setup)
2. Share the files via Google Drive/Dropbox
3. Host on your institution's web server
4. Use Netlify/Vercel (drag-and-drop deployment)

**Q: Can students use this without internet?**
A: Yes! Once loaded, it works completely offline. They can save the files locally.

**Q: Can I customize it for my institution?**
A: Yes! Modify the colors, add your logo, adjust the bias database to your curriculum needs.

**Q: What if my institution blocks GitHub/external sites?**
A: Host it locally on your institution's servers or share the files directly with students.

---

### Troubleshooting

**Q: Nothing happens when I click "Analyze"**
A: 
1. Make sure you've entered text in the input box
2. Check browser console for errors (F12)
3. Try a different browser
4. Make sure JavaScript is enabled

**Q: The heatmap doesn't show colors**
A: 
1. Ensure all three files are in the same folder
2. Check that `bias-analyzer.js` and `app.js` loaded correctly
3. Look for errors in browser console

**Q: Sample texts won't load**
A:
1. Verify `app.js` is in the same directory
2. Check browser console for errors
3. Try refreshing the page

**Q: Styles look broken**
A:
1. Make sure you're opening `index.html`, not other files
2. Clear your browser cache
3. Check that CSS is within `<style>` tags in index.html

**Q: Getting CORS errors with Python backend**
A:
1. Make sure flask-cors is installed: `pip install flask-cors`
2. Check that CORS is enabled in app.py
3. Access via http://localhost:5000, not file://

---

### Understanding Results

**Q: What do the severity levels mean?**

- **HIGH**: Strongly loaded language that typically introduces significant bias
  - Examples: "terrorist," "thug," "regime"
  - Action: Consider rewording unless context specifically requires

- **MODERATE**: Language that can introduce bias depending on context
  - Examples: "claim," "admit," "allegedly"  
  - Action: Review for consistency and appropriateness

- **LOW**: Subtle patterns that may indicate bias
  - Examples: "just," "simply," "surprising"
  - Action: Consider if these reveal assumptions

**Q: What are the categories?**

1. **Loaded Labels**: Emotionally charged terms for people/groups
2. **Framing Verbs**: Words that imply credibility/doubt
3. **Dehumanizing Language**: Pest/military metaphors for people
4. **Emotive Language**: Appeals to emotion over fact
5. **Hedging Language**: Inappropriate doubt-casting
6. **Political Framing**: Partisan terminology
7. **Sensational Language**: Exaggerated descriptions
8. **Minimizing Language**: Dismissive phrasing

**Q: Why are neutral alternatives suggested?**
A: To help writers/readers see how word choice affects perception. Not all flagged words need changing—it's about awareness.

---

### Pedagogical Questions

**Q: How should I introduce this tool to students?**
A:
1. Start with sample texts to demonstrate
2. Analyze the same story from different sources
3. Discuss why context matters
4. Have students analyze their own writing
5. Use as starting point for deeper discussion

**Q: What learning outcomes does this support?**
A:
- Critical reading and media literacy
- Understanding of framing theory
- Awareness of linguistic bias
- Improved neutral writing skills
- Source evaluation capabilities

**Q: Can this replace teaching critical thinking?**
A: No! It's a tool to *support* critical thinking education, not replace it. Students need to learn WHY these patterns matter, not just that they exist.

**Q: How do I address students who disagree with flagged words?**
A: Perfect teaching moment! Discuss:
- Why the word is flagged
- Contexts where it might be appropriate
- How different audiences might react
- Alternative framings

---

### Advanced Questions

**Q: Can I integrate this with my LMS?**
A: Yes! It's just HTML/JS, so it works embedded in Canvas, Blackboard, Moodle, etc.

**Q: Can I add machine learning features?**
A: Yes! The optional Python backend is designed for this. You could add:
- Sentiment analysis
- Entity recognition
- Comparative analysis
- Historical trend tracking

**Q: Can I create a browser extension?**
A: Absolutely! The core analysis engine can be adapted for a Chrome/Firefox extension.

**Q: How do I contribute improvements?**
A: Fork the repo, make changes, submit a pull request. Focus on educational value and accuracy.

---

### Philosophical Questions

**Q: Isn't all language biased?**
A: Great observation! Yes, true neutrality is impossible. This tool helps us be *aware* of bias patterns, not eliminate them entirely.

**Q: Who decides what's biased?**
A: The database is built on linguistic research and framing theory. But YOU decide if flagged words are problematic in your context.

**Q: Doesn't this promote self-censorship?**
A: No—it promotes awareness. Knowing how your words might be perceived helps you communicate more effectively, not less authentically.

**Q: Can bias ever be appropriate?**
A: Yes! Opinion pieces, advocacy, and persuasive writing appropriately use stronger language. The goal is intentional choice, not bland prose.

---

### Legal & Ethical Questions

**Q: Can I use this for commercial purposes?**
A: Yes! MIT license allows commercial use.

**Q: Do I need to credit the tool?**
A: Not required, but appreciated. Helps others find it!

**Q: Can I modify and redistribute?**
A: Yes! Under MIT license, you can modify and share.

**Q: Is this politically neutral?**
A: We strive for it. The bias database includes patterns from across the political spectrum. If you notice imbalance, please contribute corrections.

---

### Getting Help

**Q: I found a bug. How do I report it?**
A: Open an issue on GitHub with:
- Description of the problem
- Browser/OS
- Steps to reproduce
- Screenshot if relevant

**Q: I have a feature suggestion**
A: Great! Open a GitHub issue labeled "enhancement" and describe:
- What you want
- Why it's useful
- How it might work

**Q: Can I get support for my classroom?**
A: This is a community tool with no official support, but the educational community is helpful! Ask questions in GitHub discussions.

---

### Credits & Attribution

**Q: Who made this?**
A: Built as an open educational resource for media literacy education.

**Q: How should I cite this?**
A: 
```
AIRI De-BiaCity. (2025). Linguistic Bias Detection Tool. 
Retrieved from [your-url]
```

**Q: What research is this based on?**
A: Draws from:
- Framing theory (Goffman, Entman)
- Critical discourse analysis
- Media bias research
- Linguistic studies on loaded language

---

## Still Have Questions?

Open an issue on GitHub or check the documentation in README.md.

**Remember**: This tool is a starting point for critical thinking, not a replacement for it!
