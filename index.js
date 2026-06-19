const express = require('express')

const app = express()

app.get('/api/mensagem', (req, res)=> {
  res.json({
    mensagem:'Minha api esta funfanfo'
  })
})

app.get('/api/professor', (req, res) =>{
  res.json({
    nome:'Demetrio',
    disciplina: 'Programação'
  })
})

app.get('/api/curso', (req, res) =>{
  res.json({
    curso: 'Node.js',
    cargaHoraria: 40,
  })
})
app.get('/api/aluno', (req, res) => {
  res.json({
    nome:'Alexandre'
    idade: 16
    curso: 'Tecnico des sistema'
  })
})
app.listen(3000, () => {
  console.log('Servidor rodando')
})