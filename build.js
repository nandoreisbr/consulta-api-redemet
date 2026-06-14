const fs = require('fs');
const { execSync } = require('child_process');

try {
    console.log('Compilando README.md para HTML...');
    // Executa marked CLI via npx
    const htmlContent = execSync('npx -y marked -i README.md').toString();
    
    const template = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Documentação - Consulta METAR/SPECI REDEMET</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
            color: #222;
            background: #f4f6f9;
        }
        .markdown-body {
            background: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1, h2, h3 {
            color: #0b5ed7;
            border-bottom: 1px solid #eee;
            padding-bottom: 8px;
            margin-top: 24px;
        }
        h1 {
            margin-top: 0;
        }
        code {
            background: #f1f3f5;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: monospace;
            font-size: 0.9em;
        }
        pre {
            background: #f8f9fa;
            padding: 15px;
            border: 1px solid #e9ecef;
            border-radius: 6px;
            overflow-x: auto;
        }
        pre code {
            background: transparent;
            padding: 0;
            font-size: 0.9em;
        }
        a {
            color: #0b5ed7;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        ul, ol {
            padding-left: 20px;
        }
        li {
            margin-bottom: 8px;
        }
        .back-link {
            display: inline-block;
            margin-bottom: 20px;
            font-weight: bold;
            color: #0b5ed7;
            text-decoration: none;
        }
        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <a href="consulta-metar-speci-api-redemet.html" class="back-link">← Voltar para a Consulta</a>
    <div class="markdown-body">
        ${htmlContent}
    </div>
</body>
</html>`;

    fs.writeFileSync('README.html', template);
    console.log('README.html gerado com sucesso!');
} catch (error) {
    console.error('Erro ao compilar documentação:', error);
    process.exit(1);
}
