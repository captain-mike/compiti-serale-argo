<template>
    <div class="about-page">
      <h1>Chi Siamo</h1>
      <p>Benvenuto nella pagina About</p>
      
      <DataTable 
        title="Il Nostro Team"
        :columns="columns"
        :data="team"
      />
    </div>
  </template>
  
  <script setup lang="ts">

  
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'nome', label: 'Nome' },
    { key: 'ruolo', label: 'Ruolo' },
    { key: 'email', label: 'Email' }
  ]
  
  const team = [
    { id: 1, nome: 'Mario Rossi', ruolo: 'CEO', email: 'mario@company.com' },
    { id: 2, nome: 'Luca Bianchi', ruolo: 'CTO', email: 'luca@company.com' },
    { id: 3, nome: 'Sara Verdi', ruolo: 'Designer', email: 'sara@company.com' }
  ]
  </script>
  
  <style scoped>
  .about-page {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .about-page h1 {
    margin-bottom: 1rem;
    color: #333;
  }
  
  .about-page p {
    margin-bottom: 2rem;
    color: #666;
  }
  </style>