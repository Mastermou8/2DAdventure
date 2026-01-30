# Branch Merging Guide

This guide will help you understand how to merge branches in Git.

## Understanding Branches

Git branches allow you to work on different features or fixes independently. Eventually, you'll want to combine (merge) these changes back together.

## Common Merging Scenarios

### 1. Merging a Feature Branch into Main/Master

This is the most common scenario - you've been working on a feature branch and want to merge it into your main branch.

```bash
# First, make sure you're on the target branch (usually main or master)
git checkout main

# Pull the latest changes from remote
git pull origin main

# Merge your feature branch
git merge feature-branch-name

# Push the merged changes
git push origin main
```

### 2. Merging Main into Your Feature Branch

Sometimes you want to update your feature branch with the latest changes from main:

```bash
# Switch to your feature branch
git checkout feature-branch-name

# Merge main into your feature branch
git merge main

# Resolve any conflicts (see below)
# Then push the updated feature branch
git push origin feature-branch-name
```

### 3. Using Pull Requests (Recommended for GitHub)

The safest way to merge branches on GitHub is using Pull Requests:

1. Push your feature branch to GitHub:
   ```bash
   git push origin feature-branch-name
   ```

2. Go to your repository on GitHub
3. Click "Pull requests" tab
4. Click "New pull request"
5. Select your feature branch to merge into main
6. Review the changes
7. Click "Create pull request"
8. Add a description of your changes
9. Click "Merge pull request" when ready

## Viewing Your Branches

```bash
# List local branches
git branch

# List all branches (local and remote)
git branch -a

# See branch history
git log --oneline --graph --all --decorate
```

## Handling Merge Conflicts

If Git can't automatically merge changes, you'll get a merge conflict:

1. Git will tell you which files have conflicts
2. Open the conflicting files
3. Look for conflict markers:
   ```
   <<<<<<< HEAD
   Your current branch's code
   =======
   The code from the branch you're merging
   >>>>>>> feature-branch-name
   ```
4. Edit the file to resolve the conflict (keep what you want)
5. Remove the conflict markers
6. Stage the resolved files:
   ```bash
   git add conflicted-file.js
   ```
7. Complete the merge:
   ```bash
   git commit
   ```

## Best Practices

1. **Always pull before you push**: Make sure you have the latest changes
   ```bash
   git pull origin main
   ```

2. **Keep branches up to date**: Regularly merge main into your feature branches to avoid large conflicts later

3. **Use descriptive branch names**: Like `feature/add-player-movement` or `fix/collision-bug`

4. **Delete merged branches**: Clean up after merging
   ```bash
   # Delete local branch
   git branch -d feature-branch-name
   
   # Delete remote branch
   git push origin --delete feature-branch-name
   ```

5. **Test before merging**: Make sure your code works before merging into main

## Quick Reference Commands

```bash
# Create a new branch
git checkout -b new-branch-name

# Switch branches
git checkout branch-name

# Merge a branch into current branch
git merge branch-name

# Abort a merge if things go wrong
git merge --abort

# See what branches are merged
git branch --merged

# See what branches are not merged
git branch --no-merged
```

## Your Current Repository Status

Based on your repository, you're currently on the `copilot/merge-feature-branch` branch. If you want to merge this into your main branch, you would:

```bash
# First, check if you have a main or master branch
git branch -a

# If you need to fetch all remote branches
git fetch --all

# Switch to main (or master)
git checkout main

# Merge your feature branch
git merge copilot/merge-feature-branch

# Push the changes
git push origin main
```

## Need Help?

If you're unsure about:
- Which branches exist in your repository
- What changes are in each branch
- Whether there will be conflicts

Run these commands to investigate:
```bash
git branch -a                          # See all branches
git log --oneline --graph --all       # See commit history
git diff main..feature-branch         # See differences between branches
```

## Additional Resources

- [Git Branching Documentation](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [GitHub Pull Request Guide](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request)
