-- Création de la base de donnée
CREATE DATABASE task_management;
USE task_management;

-- Creation de la table status
CREATE TABLE Status (
    status_id INT AUTO_INCREMENT PRIMARY KEY,
    status_name VARCHAR(50) NOT NULL UNIQUE -- Limites de caracteres
) ENGINE=InnoDB;

-- Creation de la table User
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Creation de la table projet
CREATE TABLE Projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Creation de la table tache
CREATE TABLE Tasks (
    task_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority ENUM('Faible', 'Moyenne', 'Élevée') DEFAULT 'Moyenne', -- Prend la priorié moyenne par défaut
    due_date DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    status_id INT NOT NULL,
    project_id INT,
    FOREIGN KEY (status_id) REFERENCES Status(status_id),
    FOREIGN KEY (project_id) REFERENCES Projects(project_id)
) ENGINE=InnoDB;

-- Creation de la table UserTask
CREATE TABLE UserTasks (
    user_task_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    task_id INT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (task_id) REFERENCES Tasks(task_id) ON DELETE CASCADE,
    UNIQUE KEY unique_assignment (user_id, task_id)
) ENGINE=InnoDB; -- On choisis d'utilisé InnoDB comme moteur de stockage

INSERT INTO Status (status_name) 
VALUES ('À faire'), ('En cours'), ('Terminé');