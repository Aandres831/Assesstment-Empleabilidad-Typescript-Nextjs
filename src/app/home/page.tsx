'use client'
import { Card } from "../components/Card"
import { useEffect, useState } from "react"
import styled from "styled-components"
import { getCharacters } from "@/services/api"

const Container = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #fff 0%, green 100%);
`

const Title = styled.h1`
  text-align: center;
  color: white;
  font-size: 2.5rem;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
`

const LoadingText = styled.p`
  text-align: center;
  color: white;
  font-size: 1.5rem;
  margin-top: 100px;
`

const ErrorText = styled.p`
  text-align: center;
  color: #ff6b6b;
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 500px;
  margin: 100px auto;
  font-size: 1.2rem;
`

export default function Home() {
    const [characters, setCharacters] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchCharacters();
    }, []);

    const fetchCharacters = async () => {
        try {
            setLoading(true)
            const results = await getCharacters()
            setCharacters(results)
            setLoading(false)
        } catch (err: any) {
            setError("Error al cargar los personajes")
            setLoading(false)
        }
    }

    if (loading) return <Container><LoadingText>Cargando...</LoadingText></Container>
    if (error) return <Container><ErrorText>{error}</ErrorText></Container>

    return (
        <Container>
            <Title>Rick and Morty Characters</Title>
            <CardsGrid>
                {characters.map((char) => (
                    <Card
                        key={char.id}
                        title={char.name}
                        description={`${char.species} - ${char.status}`}
                        imageUrl={char.image}
                        onClick={() => console.log('Clicked:', char.name)}
                    />
                ))}
            </CardsGrid>
        </Container>
    )
}
