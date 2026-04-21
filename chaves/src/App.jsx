import './App.css'
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
} from 'react-icons/fa'
import { BsThreeDotsVertical } from 'react-icons/bs'
import logo from './assets/logo.svg'

function App() {
  const whatsappLink = 'https://wa.me/5519984581090'
  const instagramLink = 'https://www.instagram.com/emporiochaves__/'
  const facebookLink = 'https://www.facebook.com/share/1GoLsBzfuT/?mibextid=wwXIfr'
  const ifoodLink = 'https://www.ifood.com.br/delivery/campinas-sp/emporio-chaves-beer-cerveja-gelada-whisky-e-vinho-jardim-alto-da-cidade-universitaria/ccc1ba2a-f465-4ddc-bd84-e051ee6a2f4f?UTM_Medium=share&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnMGR1bh_M4lL7h0AhBNwiwtBFZQi4fmatklMLr5QFEs8ClZB_KIvVgjQg6bk_aem_lcMgM8Ydwat7Nlo1X8DzIw'

  return (
    <div className="page">
      <div className="overlay"></div>

      <div className="content">
        <div className="logo-circle">
  <img src={logo} alt="Logo Empório Chaves Beer" className="logo-crop" />
        </div>

        <h1>Empório Chaves Beer</h1>

        <div className="info-text">
          <p>•Bebida sempre gelada</p>
          <p>•Entrega rápida na região</p>
          <p>•Proibido vendas para menores de 18 anos.</p>
          <p className="ifood-call">
            •<span>Pede iFood já!</span>
          </p>
          <p className="hashtag">#bebacommoderação</p>
        </div>

        <div className="mini-icons">
          <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <FaWhatsapp />
          </a>
          <a href={instagramLink} target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href={facebookLink} target="_blank" rel="noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
        </div>

        <a
          href={ifoodLink}
          target="_blank"
          rel="noreferrer"
          className="ifood-card"
        >
          <div className="ifood-inner">
            <div className="ifood-logo-text">iFood</div>
          </div>
          <div className="ifood-label">Compre pelo iFood</div>
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="link-btn"
        >
          <span className="icon-wrap">
            <FaWhatsapp />
          </span>
          <span className="text">WhatsApp</span>
          <span className="dots">
            <BsThreeDotsVertical />
          </span>
        </a>

        <a
          href={instagramLink}
          target="_blank"
          rel="noreferrer"
          className="link-btn"
        >
          <span className="icon-wrap">
            <FaInstagram />
          </span>
          <span className="text">Instagram</span>
          <span className="dots">
            <BsThreeDotsVertical />
          </span>
        </a>

        <a
          href={facebookLink}
          target="_blank"
          rel="noreferrer"
          className="link-btn"
        >
          <span className="icon-wrap">
            <FaFacebookF />
          </span>
          <span className="text">Facebook</span>
          <span className="dots">
            <BsThreeDotsVertical />
          </span>
        </a>

        <div className="footer-text">
          Preferências de cookies • Denunciar • Privacidade
        </div>
      </div>
    </div>
  )
}

export default App