# Question 1 - Git Branching, Merging and Conflict Resolution

## Scenario
Two developers work on the same file using separate branches. Their changes conflict. Git detects the conflict and the team resolves it before merging to `main`.

## Run the practical (Windows PowerShell)
Open PowerShell in this folder and run:

```powershell
 git init
 git config user.name "Developer One"
 git config user.email "developer1@example.com"
 Set-Content -Path app.txt -Value "Shopping application"
 git add app.txt
 git commit -m "Initial project"
 git branch -M main
 git branch developer-two
 git switch -c developer-one
 Set-Content -Path app.txt -Value "Shopping application - Login feature by Developer One"
 git add app.txt
 git commit -m "Add login feature"
 git switch developer-two
 git config user.name "Developer Two"
 git config user.email "developer2@example.com"
 Set-Content -Path app.txt -Value "Shopping application - Cart feature by Developer Two"
 git add app.txt
 git commit -m "Add cart feature"
 git switch developer-one
 git merge developer-two
```

The merge reports a conflict because both branches changed the same line. Resolve it:

```powershell
Set-Content -Path app.txt -Value "Shopping application - Login and Cart features"
git add app.txt
git commit -m "Resolve merge conflict"
git switch main
git merge developer-one
git log --oneline --graph --all
```

The commands rename the initial branch to `main` immediately after the first commit. The final merge brings the completed developer branch into `main`.

## Expected result
Git identifies overlapping edits instead of silently overwriting them. The developer combines both changes, stages the resolved file and commits the merge result. `git log --graph` displays the project history.
