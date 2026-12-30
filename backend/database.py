
import sqlite3
from pathlib import Path

# Database file location
DB_PATH = Path(__file__).with_name("venturetutor.db")


def get_connection():
    """Create a connection to the SQLite database."""

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    return connection


def initialize_database():
    """Create the practice history table if it does not exist."""

    connection = get_connection()

    try:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS practice_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                topic TEXT NOT NULL,
                difficulty TEXT NOT NULL,
                question TEXT NOT NULL,
                expected_answer TEXT,
                student_answer TEXT NOT NULL,
                score INTEGER NOT NULL,
                is_correct INTEGER NOT NULL,
                feedback TEXT,
                mistakes TEXT,
                suggestion TEXT,
                explanation TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.commit()

        print("VentureTutor database initialized successfully!")

    finally:
        connection.close()


def save_practice_attempt(
    topic,
    difficulty,
    question,
    expected_answer,
    student_answer,
    score,
    is_correct,
    feedback,
    mistakes,
    suggestion,
    explanation
):
    """Save a student's practice attempt."""

    connection = get_connection()

    try:
        connection.execute("""
            INSERT INTO practice_attempts (
                topic,
                difficulty,
                question,
                expected_answer,
                student_answer,
                score,
                is_correct,
                feedback,
                mistakes,
                suggestion,
                explanation
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            topic,
            difficulty,
            question,
            expected_answer,
            student_answer,
            score,
            int(is_correct),
            feedback,
            mistakes,
            suggestion,
            explanation
        ))

        connection.commit()

    finally:
        connection.close()
