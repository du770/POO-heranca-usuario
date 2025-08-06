import React, { useState } from 'react';
import { Administrador } from './models/administrador';
import { Usuario } from './models/usuario';

const App = () => {
  const usuarioComum = new Usuario('Lucas Lima', 'lucas.lima@email.com');
  const admin = new Administrador('Eduarda Lopes', 'eduarda.lopes@email.com');

  const [senhaDigitada, setSenhaDigitada] = useState('');
  const [mensagemAutenticacao, setMensagemAutenticacao] = useState('');

  const autenticarAdmin = () => {
    if (admin.autenticar(senhaDigitada)) {
      setMensagemAutenticacao('✅ Autenticado com sucesso!');
    } else {
      setMensagemAutenticacao('❌ Senha incorreta. Tente novamente.');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Usuário comum:</h2>
      <p><strong>Nome:</strong> {usuarioComum.nome}</p>
      <p><strong>Email:</strong> {usuarioComum.email}</p>

      <h2>Administrador:</h2>
      <p><strong>Nome:</strong> {admin.nome}</p>
      <p><strong>Email:</strong> {admin.email}</p>

      <p><strong>Senha padrão:</strong> 123</p>

      <input
        type="password"
        placeholder="Digite a senha"
        value={senhaDigitada}
        onChange={(e) => setSenhaDigitada(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />
      <button onClick={autenticarAdmin} style={{ padding: '8px' }}>
        Autenticar
      </button>

      {mensagemAutenticacao && (
        <p style={{ marginTop: '15px' }}>{mensagemAutenticacao}</p>
      )}
    </div>
  );
};

export default App;