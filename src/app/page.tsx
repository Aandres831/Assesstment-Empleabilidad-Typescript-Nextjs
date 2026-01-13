'use client'
import Link from 'next/link'
import styled from 'styled-components'

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`

const Title = styled.h1`
  color: white;
  font-size: 3rem;
  margin-bottom: 16px;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.2rem;
  margin-bottom: 60px;
  text-align: center;
  max-width: 600px;
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  max-width: 900px;
  width: 100%;
`

const NavCard = styled(Link)`
  background: white;
  border-radius: 16px;
  padding: 32px 24px;
  text-decoration: none;
  color: #333;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  }
`

const CardIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 8px;
`

const CardTitle = styled.h2`
  font-size: 1.5rem;
  margin: 0;
  color: #333;
`

const CardDescription = styled.p`
  font-size: 0.95rem;
  color: #666;
  text-align: center;
  margin: 0;
`

export default function Home() {
  return (
    <Container>
      <Title>Bienvenido</Title>
      <Subtitle>
        Explora las diferentes secciones de la aplicación
      </Subtitle>

      <CardsGrid>
        <NavCard href="/home">
          <CardIcon></CardIcon>
          <CardTitle>Home</CardTitle>
          <CardDescription>
            Ver personajes de Rick and Morty
          </CardDescription>
        </NavCard>

        <NavCard href="/login">
          <CardIcon></CardIcon>
          <CardTitle>Login</CardTitle>
          <CardDescription>
            Inicia sesión en tu cuenta
          </CardDescription>
        </NavCard>

        <NavCard href="/register">
          <CardIcon></CardIcon>
          <CardTitle>Register</CardTitle>
          <CardDescription>
            Crea una nueva cuenta
          </CardDescription>
        </NavCard>

        <NavCard href="/dashboard">
          <CardIcon></CardIcon>
          <CardTitle>Dashboard</CardTitle>
          <CardDescription>
            Panel de control
          </CardDescription>
        </NavCard>
      </CardsGrid>
    </Container>
  )
}
