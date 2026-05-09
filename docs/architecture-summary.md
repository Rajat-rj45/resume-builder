# Architecture Summary

This repository implements the architecture described in `resume_builder_saas_architecture.docx` as a practical MVP scaffold.

## Monorepo Layout

- `frontend/`: Next.js App Router application
- `backend/`: Express + MongoDB API
- `docs/`: implementation notes

## Frontend Highlights

- Landing page
- Login and signup pages
- Dashboard page
- Template listing page with 20 templates
- Builder page with sidebar-form-preview layout
- Client-side PDF export from the rendered React preview
- Reusable UI, form, preview, and template components

## Backend Highlights

- MongoDB connection config
- User, Resume, and Template models
- Auth, resume, and template controllers
- JWT auth middleware
- Error handling middleware

## Recommended Next Steps

- Add payment integration for premium templates
- Add AI summary generation
- Add autosave and version history
- Add test coverage
