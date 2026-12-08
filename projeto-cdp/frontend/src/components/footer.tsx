import './footer.css'

const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="app-footer">
      <span>© {copyrightYear} Controle de Despesas Pessoal. Todos os direitos reservados.</span>
      <div className="footer-authors">
        <span>Desenvolvido por:</span>
        <a href="https://github.com/robertdouglasaimon" target="_blank" rel="noreferrer">
          Robert Douglas.
        </a>
        <a href="https://github.com/Gabriel20px" target="_blank" rel="noreferrer">
          Gabriel Soares.
        </a>
        <a href="https://github.com/SantosWN" target="_blank" rel="noreferrer">
          Washington Santos.
        </a>
      </div>
    </footer>
  )
}

export default Footer
