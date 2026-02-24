import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      alert(`Obrigado por assinar com o email: ${email}!`)
      setEmail('')
    }
  }

  const offers = [
    {
      id: 1,
      name: 'Ajuga reptans',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 2,
      name: 'Cordyline fruticosa',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 3,
      name: 'Crassula ovata',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 4,
      name: 'Cyperus rotundus',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 5,
      name: 'Delairea odorata',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 6,
      name: 'Datura metel',
      price: 'R$ 20,00',
      image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=300&q=80'
    }
  ]

  return (
    <>
      <div className="container">
        {/* Header */}
        <nav className="navbar">
          <div className="nav-logo">casaVerde</div>
          <div className="nav-links">
            <a href="#como-fazer">Como fazer</a>
            <span className="slash">/</span>
            <a href="#ofertas">Ofertas</a>
            <span className="slash">/</span>
            <a href="#depoimentos">Depoimentos</a>
            <span className="slash">/</span>
            <a href="#videos">Vídeos</a>
            <span className="slash">/</span>
            <a href="#carrinho">Meu carrinho</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h3 className="hero-subtitle">Sua casa com as</h3>
            <h1 className="hero-title">melhores<br />plantas</h1>
            <p className="hero-desc">Encontre aqui uma vasta seleção de plantas para decorar a sua casa e torná-lo uma pessoa mais feliz no seu dia a dia. Entre com seu e-mail e assine nossa newsletter para saber das novidades da marca.</p>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Insira seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Assinar newsletter
              </button>
            </form>
          </div>

          <div className="hero-image-container">
            <div className="yellow-blob"></div>
            <img
              src="https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&w=800&q=80"
              alt="Planta grande em vaso"
              className="hero-image"
              style={{ mixBlendMode: 'multiply', borderRadius: '10px' }}
            />
          </div>
        </section>

        {/* Steps Section */}
        <section className="steps-section" id="como-fazer">
          <div className="steps-image"></div>
          <div className="steps-content">
            <h2>Como conseguir<br /><span>minha planta</span></h2>

            <div className="step-item">
              <div className="step-icon">✈</div>
              <div className="step-text">Escolha suas plantas</div>
            </div>

            <div className="step-item">
              <div className="step-icon">🛒</div>
              <div className="step-text">Faça seu pedido</div>
            </div>

            <div className="step-item">
              <div className="step-icon">🚚</div>
              <div className="step-text">Aguarde na sua casa</div>
            </div>
          </div>
        </section>

        {/* Offers Section */}
        <section className="offers-section" id="ofertas">
          <p className="subtitle">Conheça nossas</p>
          <h2>ofertas</h2>

          <div className="offers-grid">
            {offers.map((offer) => (
              <div className="offer-card" key={offer.id}>
                <div className="offer-image-container">
                  <img src={offer.image} alt={offer.name} style={{ borderRadius: '50%', width: '120px', height: '120px', objectFit: 'cover' }} />
                </div>
                <div className="offer-details">
                  <h3 className="offer-title">{offer.name}</h3>
                  <p className="offer-price">{offer.price}</p>
                  <a href="#" className="offer-buy">
                    Comprar →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer minimal just for completion */}
      <footer style={{ backgroundColor: '#202020', color: 'white', padding: '3rem 0', textAlign: 'center', marginTop: '4rem' }}>
        <div className="container">
          <div className="nav-logo" style={{ color: 'white', marginBottom: '1rem' }}>casaVerde</div>
          <p style={{ color: '#7A7A7A' }}>&copy; 2026 Casa Verde. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  )
}

export default App
