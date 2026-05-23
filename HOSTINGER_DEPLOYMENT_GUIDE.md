# Hostinger Deployment Guide

## 🚀 Quick Deployment Steps

### 1. Upload Files
1. Login to your Hostinger control panel
2. Open **File Manager**
3. Navigate to `public_html` directory
4. Upload the entire contents of the `out` folder to `public_html`
   - Make sure to upload the `.htaccess` file as well (it might be hidden)

### 2. Directory Structure (after upload)
Your `public_html` should look like this:
```
public_html/
├── index.html (your homepage)
├── .htaccess (for clean URLs)
├── about/
│   └── index.html
├── contact/
│   └── index.html
├── services/
│   └── index.html
├── blog/
│   ├── index.html
│   └── 1/, 2/, 3/ (blog posts)
├── _next/ (Next.js assets)
├── team/ (your team images)
└── other pages...
```

### 3. Test Your Website
After uploading, test these URLs:
- `https://yourdomain.com/` ✅ Homepage
- `https://yourdomain.com/contact` ✅ Contact page
- `https://yourdomain.com/services` ✅ Services page
- `https://yourdomain.com/about` ✅ About page

## 🔧 If Links Still Don't Work

### Option A: Hostinger Settings
1. Go to Hostinger control panel
2. Find **Website Settings** or **Advanced Settings**  
3. Enable **Clean URLs** or **URL Rewriting** if available

### Option B: Manual Link Update (Fallback)
If clean URLs don't work, you can manually update links to use `.html`:
- Change `/contact` to `/contact.html`
- Change `/services` to `/services.html`

But try the clean URL approach first!

## 📝 Important Notes
- The new build uses **trailing slash** configuration
- Routes like `/contact` will automatically look for `contact/index.html`
- The `.htaccess` file handles URL rewriting for Apache servers
- All your pages are now **statically generated** for fast loading

## 🐛 Troubleshooting
If pages still show 404:
1. Verify all files uploaded correctly
2. Check if `.htaccess` file is present in `public_html`
3. Contact Hostinger support to enable mod_rewrite
4. As last resort, use the `.html` extensions in your links

## ✅ Success Indicators
Your website is working correctly when:
- Homepage loads at your domain
- Navigation buttons work without errors
- All team images display properly
- Contact and services pages load correctly