\# VentureTutor – AI-Powered Personalized Learning Assistant



\## Project Overview



VentureTutor is an AI-powered personalized learning assistant designed to help students learn programming through interactive lessons, AI-generated practice questions, progressive hints, answer evaluation, quizzes, and learning analytics.



It uses Google's Gemini API to provide personalized educational support.



\## Objectives



\- Provide personalized programming lessons.

\- Generate AI-based practice questions.

\- Offer progressive hints.

\- Evaluate student answers.

\- Provide an interactive AI tutoring chat.

\- Track learning progress.

\- Recommend topics for improvement.



\## Key Features



1\. \*\*AI Tutor:\*\* Generates programming lessons and explanations.

2\. \*\*AI Practice Generator:\*\* Creates questions at Beginner, Intermediate, and Advanced levels.

3\. \*\*Progressive Hints:\*\* Provides up to three hints per question.

4\. \*\*Answer Evaluation:\*\* Checks answers and provides feedback.

5\. \*\*AI Chat:\*\* Answers programming-related questions.

6\. \*\*Quiz Module:\*\* Supports interactive programming practice.

7\. \*\*Learning Dashboard:\*\* Displays analytics and progress charts.

8\. \*\*Personalized Recommendations:\*\* Suggests topics based on student performance.



\## Technology Stack



| Component | Technology |

|---|---|

| Backend | Python, FastAPI |

| Frontend | HTML, CSS, JavaScript |

| Database | SQLite |

| AI Integration | Google Gemini API |

| Data Visualization | Chart.js |

| Development | Visual Studio Code |



\## Project Structure



```text

venturetutor/

├── backend/

│   ├── .env

│   ├── .gitignore

│   ├── main.py

│   └── database.py

├── frontend/

│   ├── index.html

│   ├── script.js

│   └── style.css

├── .gitignore

└── README.md

```



\## Installation and Setup



\### Prerequisites



\- Python

\- Git

\- Google Gemini API key



\### 1. Clone the Repository



```bash

git clone https://github.com/satyamsarit29735-arch/VentureTutor.git

cd VentureTutor

```



\### 2. Install Dependencies



Install the required Python packages according to the project's requirements.



\### 3. Configure Gemini API



Create `backend/.env` and add:



```env

GEMINI\_API\_KEY=your\_gemini\_api\_key\_here

```



Never publish your actual API key.



\### 4. Start the Backend



```bash

cd backend

uvicorn main:app --reload

```



Backend URL: http://127.0.0.1:8000



API documentation: http://127.0.0.1:8000/docs



\### 5. Start the Frontend



Open a second terminal:



```bash

cd frontend

python -m http.server 5500

```



Frontend URL: http://127.0.0.1:5500



\## Testing



The project was tested for:



\- AI lesson generation.

\- Practice question generation at all three difficulty levels.

\- Progressive hints and hint limits.

\- Correct and incorrect answer evaluation.

\- Empty answer validation.

\- AI chat and chat clearing.

\- Quiz functionality.

\- Dashboard analytics.

\- Topic performance charts.

\- Practice accuracy charts.

\- Learning progress charts.

\- Personalized learning recommendations.



\## Limitations



\- An internet connection is required for Gemini API functionality.

\- AI-generated responses may require verification.

\- The application is an academic prototype, not an enterprise-scale platform.



\## Future Scope



\- Student authentication.

\- Support for additional programming languages.

\- Adaptive learning paths.

\- Downloadable performance reports.

\- Public deployment.



\## Project Repository



GitHub: https://github.com/satyamsarit29735-arch/VentureTutor



\## Author



\*\*Satyam Sarit Jena\*\*



IIT Patna – AIML B4 Programme



\*\*Project:\*\* VentureTutor – AI-Powered Personalized Learning Assistant



