document.addEventListener('DOMContentLoaded', () => {

  /*Ação do Botão CTA (Rolagem suave + Destaque)*/
  const btnCta = document.getElementById('btnCta');
  btnCta.addEventListener('click', () => {
    const contactSection = document.getElementById('contato');
    contactSection.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nome').focus();
  });

  /*Consumo API ViaCEP*/
  const cepInput = document.getElementById('cep');
  const cidadeInput = document.getElementById('cidade');

  cepInput.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, '');

    if (cep.length === 8) {
      cidadeInput.value = 'Carregando...';
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
          cidadeInput.value = '';
          alert('CEP não encontrado.');
        } else {
          cidadeInput.value = `${data.localidade} - ${data.uf}`;
        }
      } catch (error) {
        console.error('Erro ao buscar o CEP:', error);
        cidadeInput.value = '';
        alert('Erro ao consultar o CEP. Tente novamente.');
      }
    } else if (cep !== '') {
      alert('Por favor, informe um CEP válido com 8 dígitos.');
      cidadeInput.value = '';
    }
  });

  /*Ação Formulário de Contato (Mensagem de Agradecimento via JS)*/
  const contactForm = document.getElementById('contactForm');
  const feedbackMessage = document.getElementById('feedbackMessage');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;

    /*Exibição mensagem de agradecimento*/
    feedbackMessage.textContent = `Obrigado pelo contato, ${nome}! Retornaremos em breve.`;
    feedbackMessage.classList.remove('hidden');
    feedbackMessage.classList.add('success');

    /*Reset do formulário*/
    contactForm.reset();
  });

});