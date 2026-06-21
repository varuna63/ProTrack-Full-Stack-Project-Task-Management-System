-- ============================================================
--  ProTrack — MySQL Database Setup
--  Run: mysql -u root -p < database.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS protrack CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE protrack;

-- ── Tables ────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(150) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       ENUM('admin','member') DEFAULT 'member',
    avatar     VARCHAR(10)  DEFAULT '👤',
    bio        TEXT,
    created_at DATETIME     DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(200) NOT NULL,
    description TEXT,
    status      ENUM('active','completed','on_hold','archived') DEFAULT 'active',
    priority    ENUM('low','medium','high','critical')          DEFAULT 'medium',
    color       VARCHAR(20)  DEFAULT '#6c63ff',
    created_by  INT          NOT NULL,
    deadline    DATE,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tasks (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(300) NOT NULL,
    description TEXT,
    status      ENUM('todo','in_progress','review','done') DEFAULT 'todo',
    priority    ENUM('low','medium','high','critical')     DEFAULT 'medium',
    project_id  INT,
    assignee_id INT,
    created_by  INT          NOT NULL,
    due_date    DATE,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id)  REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (assignee_id) REFERENCES users(id)    ON DELETE SET NULL,
    FOREIGN KEY (created_by)  REFERENCES users(id)    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS teams (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT  NOT NULL,
    project_id INT  NOT NULL,
    role       ENUM('owner','admin','member') DEFAULT 'member',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_team (user_id, project_id),
    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS comments (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    content    TEXT NOT NULL,
    task_id    INT  NOT NULL,
    user_id    INT  NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id)   ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)   ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS activity_log (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    action      VARCHAR(255) NOT NULL,
    entity_type VARCHAR(50),
    entity_id   INT,
    entity_name VARCHAR(255),
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── Indexes ───────────────────────────────────────────────────
CREATE INDEX idx_projects_created_by  ON projects(created_by);
CREATE INDEX idx_tasks_project_id     ON tasks(project_id);
CREATE INDEX idx_tasks_assignee_id    ON tasks(assignee_id);
CREATE INDEX idx_tasks_created_by     ON tasks(created_by);
CREATE INDEX idx_teams_user_id        ON teams(user_id);
CREATE INDEX idx_teams_project_id     ON teams(project_id);
CREATE INDEX idx_comments_task_id     ON comments(task_id);
CREATE INDEX idx_activity_user_id     ON activity_log(user_id);
