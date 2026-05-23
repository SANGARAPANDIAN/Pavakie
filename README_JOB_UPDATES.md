# How to Update Job Openings After Website Deployment

## Quick Update Guide

### 📍 Location of Job Data
File: `src/data/jobOpenings.ts`

### 🔄 How to Make Changes

#### 1. Adding a New Position
```typescript
{
  id: 5, // Use next available ID
  title: 'New Position Title',
  department: 'Engineering',
  location: 'Remote',
  type: 'Internship',
  experience: 'Basic to Intermediate',
  skills: ['Skill1', 'Skill2', 'Skill3'],
  description: 'Detailed job description...',
  requirements: [
    'Requirement 1',
    'Requirement 2',
    'Requirement 3'
  ],
  isActive: true
}
```

#### 2. Removing a Position
Set `isActive: false` or delete the entire object.

#### 3. Updating an Existing Position
Modify any field in the existing job object.

### 🚀 Deployment Process

1. **Edit the file** → Make your changes to `jobOpenings.ts`
2. **Save changes** → Commit to your Git repository  
3. **Push to hosting** → Your platform automatically redeploys
4. **Live in minutes** → Changes appear on your website

### 📋 Common Updates

**Change job title:**
```typescript
title: 'Senior FullStack Developer with AI'
```

**Update skills required:**
```typescript
skills: ['React', 'Node.js', 'Python', 'AI/ML', 'Docker', 'AWS']
```

**Modify requirements:**
```typescript
requirements: [
  '2+ years experience with React and Node.js',
  'Strong portfolio of AI/ML projects',
  'Experience with cloud platforms (AWS/GCP)'
]
```

**Temporarily hide a position:**
```typescript
isActive: false
```

### 🎯 Best Practices

- **Always use unique IDs** for new positions
- **Keep job descriptions clear and specific**
- **Update skills based on current technology needs**
- **Use isActive flag** instead of deleting (for tracking)
- **Test locally** before pushing to production

### 📱 Alternative Update Methods

#### Option 1: GitHub Web Interface
1. Go to your GitHub repository
2. Navigate to `src/data/jobOpenings.ts`
3. Click "Edit" button
4. Make changes directly in browser
5. Commit changes

#### Option 2: Local Development
1. Clone your repository
2. Edit `jobOpenings.ts` in your code editor
3. Commit and push changes
4. Automatic deployment triggers

#### Option 3: Content Management (Future Enhancement)
Consider integrating a headless CMS for non-technical team members to update job postings through a web interface.

### 🔧 Technical Notes

- File exports `jobOpenings` array and helper functions
- `getActiveJobOpenings()` filters only active positions
- `getJobById(id)` retrieves specific job details
- Changes are reflected immediately after deployment
- No database required - data stored in TypeScript file

### 📞 Support

If you need help updating job positions or want to implement a content management system for easier updates, contact your development team.
