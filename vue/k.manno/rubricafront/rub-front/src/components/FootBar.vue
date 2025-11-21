<template>
    <footer class="footer-bar">
      <div class="footer-container">
        <p>&copy; {{ currentYear }} Rubrica. Tutti i diritti riservati. Kevin.Manno</p>
        <div class="footer-links">
          <a href="#" target="_blank">Privacy Policy</a>
          <a href="#" target="_blank">Termini di Servizio</a>
          <a href="#" target="_blank">Contatti</a>
        </div>
      </div>
    </footer>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  
  const currentYear = ref(new Date().getFullYear())
  </script>
  
  <style scoped>
  .footer-bar {
    background-color: #333;
    color: #fff;
    padding: 1rem 2rem;
    margin-top: 2rem;
    text-align: center;
    font-size: 0.9rem;    
    margin-top: 32rem;


  }
  
  .footer-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    align-items: center;
  }
  
  .footer-links {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  
  .footer-links a {
    color: #4CAF50;
    text-decoration: none;
    transition: color 0.3s ease;
  }
  
  .footer-links a:hover {
    color: #fff;
  }
  
  /* Responsive */
  @media (min-width: 600px) {
    .footer-container {
      flex-direction: row;
      justify-content: space-between;
    }
  }
  </style>
  