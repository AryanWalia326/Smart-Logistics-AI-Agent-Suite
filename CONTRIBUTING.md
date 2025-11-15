# 🤝 Contributing to LogistiQ Pro

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=667EEA&center=true&vCenter=true&random=false&width=600&lines=We+Love+Your+Contributions!;Building+the+Future+Together;Join+Our+Community" alt="Typing SVG" />

### 🌟 **Thank you for contributing to LogistiQ Pro!**

[![Contributors](https://img.shields.io/badge/Contributors-Welcome-brightgreen?style=for-the-badge)]()
[![PRs](https://img.shields.io/badge/PRs-Welcome-blue?style=for-the-badge)]()
[![Code of Conduct](https://img.shields.io/badge/Code%20of-Conduct-purple?style=for-the-badge)]()

</div>

---

## 📋 Table of Contents

- [🎯 Code of Conduct](#-code-of-conduct)
- [🚀 How to Contribute](#-how-to-contribute)
- [🐛 Reporting Bugs](#-reporting-bugs)
- [💡 Suggesting Features](#-suggesting-features)
- [🔧 Development Setup](#-development-setup)
- [📝 Coding Standards](#-coding-standards)
- [✅ Pull Request Process](#-pull-request-process)

---

## 🎯 Code of Conduct

<table>
<tr>
<td width="33%" align="center">
<h3>🤝 Be Respectful</h3>
Treat everyone with respect and kindness. We're all here to learn and grow together.
</td>
<td width="33%" align="center">
<h3>💬 Be Constructive</h3>
Provide helpful feedback and focus on solutions, not problems.
</td>
<td width="33%" align="center">
<h3>🌍 Be Inclusive</h3>
Welcome and support people of all backgrounds and identities.
</td>
</tr>
</table>

---

## 🚀 How to Contribute

<div align="center">

### Choose Your Adventure! 🎮

</div>

```mermaid
graph TD
    A[🎯 I Want to Contribute] --> B{What Type?}
    B -->|🐛| C[Report Bug]
    B -->|💡| D[Suggest Feature]
    B -->|💻| E[Code Contribution]
    B -->|📚| F[Documentation]
    C --> G[Open Issue]
    D --> G
    E --> H[Fork & PR]
    F --> H
    style A fill:#667eea,stroke:#764ba2,stroke-width:3px,color:#fff
    style B fill:#0ba360,stroke:#3cba92,stroke-width:2px,color:#fff
    style H fill:#4facfe,stroke:#00f2fe,stroke-width:2px,color:#fff
```

---

## 🐛 Reporting Bugs

<details open>
<summary><h3>📝 Bug Report Checklist</h3></summary>

- [ ] **Search existing issues** - Check if someone already reported it
- [ ] **Use the bug template** - Helps us understand the problem faster
- [ ] **Provide detailed steps** - Help us reproduce the issue
- [ ] **Include screenshots** - A picture is worth a thousand words
- [ ] **System information** - OS, browser, versions, etc.
- [ ] **Expected vs Actual** - What should happen vs what happened

### 🎯 Perfect Bug Report Example

```markdown
**🐛 Bug Description**
Dashboard metrics not updating in real-time

**📋 Steps to Reproduce**
1. Open Dashboard page
2. Wait for 5 seconds
3. Metrics remain static

**✅ Expected Behavior**
Metrics should update every 5 seconds

**❌ Actual Behavior**
No updates occurring

**📸 Screenshots**
[Attach screenshot]

**💻 Environment**
- OS: Windows 11
- Browser: Chrome 120
- Version: 1.0.0
```

</details>

---

## 💡 Suggesting Features

<details open>
<summary><h3>✨ Feature Request Template</h3></summary>

### 🎯 Feature Proposal

**💡 Feature Name**
Brief, catchy name for your feature

**🎨 Description**
Clear explanation of what you want to add

**🌟 Benefits**
- Benefit 1
- Benefit 2
- Benefit 3

**📊 Use Cases**
1. Scenario 1
2. Scenario 2

**🎬 Examples**
Provide mockups, links, or references

**🔧 Technical Considerations**
Any implementation thoughts

</details>
- Proper TypeScript typing
- Use meaningful variable names

### Testing

```bash
# Backend tests
cd backend
pytest tests/

# Frontend tests
cd frontend
npm test
```

### Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `test:` Test changes
- `refactor:` Code refactoring
- `chore:` Maintenance tasks

Example: `feat: add demand forecasting agent`

## Project Structure

```
smart-logistics-ai/
├── backend/           # FastAPI backend
│   ├── app/
│   │   ├── agents/   # AI agents
│   │   ├── api/      # API endpoints
│   │   └── models/   # Database models
│   └── tests/        # Backend tests
├── frontend/         # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── tests/       # Frontend tests
└── docs/            # Documentation
```

## Questions?

Feel free to ask questions by opening an issue or joining our Discord community.

Thank you for contributing! 🎉
