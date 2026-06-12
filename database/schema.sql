CREATE DATABASE IF NOT EXISTS lms_engine;
USE lms_engine;

-- Tracks table
CREATE TABLE tracks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT
);

-- Students table
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  selected_track INT,
  enrolled_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (selected_track) REFERENCES tracks(id)
);

-- Modules table
CREATE TABLE modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  track_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  sequence_order INT NOT NULL,
  is_locked BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (track_id) REFERENCES tracks(id)
);

-- Micro lessons table
CREATE TABLE micro_lessons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  module_id INT NOT NULL,
  title VARCHAR(100) NOT NULL,
  sequence_order INT NOT NULL,
  is_locked BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- Progress table
CREATE TABLE progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  lesson_id INT NOT NULL,
  status ENUM('locked','unlocked','done') DEFAULT 'locked',
  completed_at DATETIME,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (lesson_id) REFERENCES micro_lessons(id)
);

-- Quiz results table
CREATE TABLE quiz_results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  module_id INT NOT NULL,
  passed BOOLEAN DEFAULT FALSE,
  taken_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (module_id) REFERENCES modules(id)
);

-- Seed tracks
INSERT INTO tracks (name, description) VALUES
('Software Development', 'Learn coding from scratch to deployment'),
('AI Automation', 'Build automation workflows using AI'),
('AI Foundations', 'Understand how AI and ML works'),
('AI Content Creation', 'Create content using AI tools');

-- Seed modules for Software Development (track 1)
INSERT INTO modules (track_id, title, sequence_order, is_locked) VALUES
(1, 'Intro to Programming', 1, FALSE),
(1, 'Data Structures', 2, TRUE),
(1, 'Web Basics', 3, TRUE),
(1, 'APIs & Backend', 4, TRUE),
(1, 'Deployment', 5, TRUE);

-- Seed modules for AI Automation (track 2)
INSERT INTO modules (track_id, title, sequence_order, is_locked) VALUES
(2, 'Automation Basics', 1, FALSE),
(2, 'Workflow Design', 2, TRUE),
(2, 'API Integrations', 3, TRUE),
(2, 'AI Triggers', 4, TRUE),
(2, 'Putting It Together', 5, TRUE);

-- Seed modules for AI Foundations (track 3)
INSERT INTO modules (track_id, title, sequence_order, is_locked) VALUES
(3, 'What is AI?', 1, FALSE),
(3, 'Machine Learning', 2, TRUE),
(3, 'Neural Networks', 3, TRUE),
(3, 'LLMs & Prompting', 4, TRUE),
(3, 'AI Ethics', 5, TRUE);

-- Seed modules for AI Content Creation (track 4)
INSERT INTO modules (track_id, title, sequence_order, is_locked) VALUES
(4, 'Content Strategy', 1, FALSE),
(4, 'Prompt Engineering', 2, TRUE),
(4, 'Image Generation', 3, TRUE),
(4, 'Video & Audio', 4, TRUE),
(4, 'Publishing', 5, TRUE);

-- Seed micro lessons for each module (5 lessons each)
INSERT INTO micro_lessons (module_id, title, sequence_order, is_locked) VALUES
(1, 'Overview & Goals', 1, FALSE),
(1, 'Core Concepts', 2, TRUE),
(1, 'Hands-on Practice', 3, TRUE),
(1, 'Deep Dive', 4, TRUE),
(1, 'Wrap-up & Recap', 5, TRUE),

(2, 'Overview & Goals', 1, TRUE),
(2, 'Core Concepts', 2, TRUE),
(2, 'Hands-on Practice', 3, TRUE),
(2, 'Deep Dive', 4, TRUE),
(2, 'Wrap-up & Recap', 5, TRUE),

(3, 'Overview & Goals', 1, TRUE),
(3, 'Core Concepts', 2, TRUE),
(3, 'Hands-on Practice', 3, TRUE),
(3, 'Deep Dive', 4, TRUE),
(3, 'Wrap-up & Recap', 5, TRUE),

(4, 'Overview & Goals', 1, TRUE),
(4, 'Core Concepts', 2, TRUE),
(4, 'Hands-on Practice', 3, TRUE),
(4, 'Deep Dive', 4, TRUE),
(4, 'Wrap-up & Recap', 5, TRUE),

(5, 'Overview & Goals', 1, TRUE),
(5, 'Core Concepts', 2, TRUE),
(5, 'Hands-on Practice', 3, TRUE),
(5, 'Deep Dive', 4, TRUE),
(5, 'Wrap-up & Recap', 5, TRUE);