# Page snapshot

```yaml
- generic [ref=e1]:
  - heading "Login" [level=2] [ref=e2]
  - generic [ref=e3]:
    - text: "Username:"
    - textbox "Username:" [ref=e4]: testuser
    - text: "Password:"
    - textbox "Password:" [ref=e5]: password123
    - button "Login" [active] [ref=e6]
  - paragraph [ref=e7]: Invalid username or password.
```