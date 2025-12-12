# Smart_Task_Planner
# Task Manager - AI-Powered Goal Planning

An intelligent task management application that uses Google's Gemini AI to break down your goals into actionable plans and manageable tasks.

## Features

- *AI-Powered Planning*: Describe your goal and get a detailed, structured plan
- *Smart Task Breakdown*: Complex goals are automatically divided into manageable tasks
- *Modern UI*: Clean, responsive interface built with React and Tailwind CSS
- *Real-time Processing*: Instant plan generation using Google Gemini AI

## Tech Stack

### Frontend
- *React* 19.2.0 - Modern JavaScript library for building user interfaces
- *Tailwind CSS* 3.0.0 - Utility-first CSS framework
- *React Icons* 5.5.0 - Popular icon library

### Backend
- *Node.js* with Express 5.1.0 - Fast, minimalist web framework
- *Google Generative AI* 0.24.1 - Integration with Gemini AI
- *CORS* 2.8.5 - Cross-origin resource sharing
- *dotenv* 17.2.3 - Environment variable management

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

## Installation

### 1. Clone the repository
bash
git clone <repository-url>
cd Task_Manager_Unthinkable


### 2. Backend Setup
bash
cd backend
npm install


Create a .env file in the backend directory:
env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000


### 3. Frontend Setup
bash
cd ../frontend
npm install


## Getting Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your .env file

## Running the Application

### Start the Backend Server
bash
cd backend
npm start

The backend will run on http://localhost:5000

### Start the Frontend Development Server
bash
cd frontend
npm start

The frontend will run on http://localhost:3000

## Usage

1. *Open the application* in your browser at http://localhost:3000
2. *Describe your goal* in the text area - be as detailed as possible
3. *Click "Generate Plan"* to let AI create a structured plan
4. *Review the generated tasks* and timeline

### Example Goals
- "Launch my new e-commerce store in 90 days"
- "Learn Python programming and build a web application in 6 months"
- "Organize a company retreat for 50 employees in 3 months"
- "Write and publish a book about digital marketing in 1 year"

## Project Structure


Task_Manager_Unthinkable/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment variables template
│   └── .env              # Your environment variables (create this)
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── GoalInputForm.jsx  # Goal input form component
│   │   └── index.js       # React entry point
│   ├── public/            # Static assets
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind CSS configuration
└── README.md             # This file


## API Endpoints

### POST /api/generate-plan
Generates a structured plan from a goal description.

*Request Body:*
json
{
  "goal": "Your goal description here"
}


*Response:*
json
{
  "plan": "Generated plan with tasks and timeline"
}


## Development

### Frontend Development
bash
cd frontend
npm run build    # Build for production
npm test         # Run tests


### Backend Development
bash
cd backend
npm run dev      # Run with nodemon (if configured)


## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| GEMINI_API_KEY | Your Google Gemini API key | Yes |
| PORT | Backend server port (default: 5000) | No |

## Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/amazing-feature)
3. Commit your changes (git commit -m 'Add some amazing feature')
4. Push to the branch (git push origin feature/amazing-feature)
5. Open a Pull Request

## Troubleshooting

### Common Issues

*Backend not starting:*
- Ensure you have a valid Gemini API key in your .env file
- Check that port 5000 is not already in use

*Frontend not connecting to backend:*
- Verify the backend is running on port 5000
- Check for CORS issues in browser console

*API key errors:*
- Ensure your Gemini API key is valid and has proper permissions
- Check API quotas and limits

## License

This project is licensed under the ISC License.

## Support

For support, please open an issue in the repository or contact the development team. readme daal de iss me
