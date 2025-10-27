DROP DATABASE IF EXISTS modelo_jwt;
CREATE DATABASE modelo_jwt;
USE modelo_jwt;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100),
    senha VARCHAR(100),
    cargo VARCHAR(50)
);

CREATE TABLE pacientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100),
    telefone VARCHAR(11),
    cpf VARCHAR(11),
    endereco VARCHAR(100)
);

CREATE TABLE médicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
	nome VARCHAR(100),
    email VARCHAR(100),
    telefone VARCHAR(11),
    cpf VARCHAR(11),
    endereco VARCHAR(100),
    especialidade VARCHAR(50),
    senha VARCHAR(100),
);

CREATE TABLE consultas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente INT,
    id_médico INT,
    data DATE,
    hora TIME,
    status VARCHAR(30),
	FOREIGN KEY (id_paciente) REFERENCES pacientes(id),
    FOREIGN KEY (id_médico) REFERENCES médicos(id)
);