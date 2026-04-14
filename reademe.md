# MERN Comments App

A simple full-stack comments application built with **React**, **Vite**, **Express**, and **MongoDB/Mongoose**.  
Users can create, view, edit, and delete comments.

## Features

- Add a new comment with a username
- View all comments
- Edit an existing comment
- Delete a comment
- Frontend styled with Tailwind CSS

## Tech Stack

### Frontend
- React 19
- Vite
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express
- MongoDB
- Mongoose

## Project Structure

- `frontend/` - React app
- `backend/` - Express API

## API Endpoints

- `GET /comments` - Get all comments
- `POST /comments` - Create a new comment
- `PUT /comments/:id` - Update a comment
- `DELETE /comments/:id` - Delete a comment

## Getting Started

### Prerequisites
- Node.js
- npm
- MongoDB running locally or a MongoDB connection string

If your backend uses environment variables, create a `.env` file and add your MongoDB connection string.

Example: