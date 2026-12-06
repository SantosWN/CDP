
CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT, -- No MySQL use: INT AUTO_INCREMENT
    usuario_id INTEGER NULL,              -- NULL = Categoria global padrão do sistema
    nome VARCHAR(50) NOT NULL,
    tipo VARCHAR(10) NOT NULL,            -- 'receita' ou 'despesa'
    icone VARCHAR(50) DEFAULT 'tag',
    cor VARCHAR(10) DEFAULT '#6c757d',
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

SELECT * FROM categorias;

DROP TABLE categorias;

INSERT INTO categorias (usuario_id, nome, tipo, icone, cor) VALUES
(NULL, 'Alimentação', 'despesa', 'utensils', '#e74c3c'),
(NULL, 'Transporte', 'despesa', 'car', '#3498db'),
(NULL, 'Moradia', 'despesa', 'home', '#f39c12'),
(NULL, 'Saúde', 'despesa', 'heartbeat', '#2ecc71'),
(NULL, 'Lazer', 'despesa', 'gamepad', '#9b59b6'),
(NULL, 'Salário', 'receita', 'money-bill-wave', '#27ae60'),
(NULL, 'Investimentos', 'receita', 'chart-line', '#2980b9'),
(NULL, 'Outros', 'receita', 'plus-circle', '#95a5a6');