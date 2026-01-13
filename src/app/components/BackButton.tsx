'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';

const ButtonContainer = styled.div`
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 1000;
`;

const StyledLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: white;
  color: #333;
  border-radius: 50%;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  font-size: 1.5rem;

  &:hover {
    transform: translateX(-5px);
    background: #f8f9fa;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }

  &::before {
    content: '←';
  }
`;

export default function BackButton() {
    const pathname = usePathname();

    if (pathname === '/' || pathname === '/home' && false) {

    }

    if (pathname === '/') return null;

    return (
        <ButtonContainer>
            <StyledLink href="/" aria-label="Volver al inicio" />
        </ButtonContainer>
    );
}
