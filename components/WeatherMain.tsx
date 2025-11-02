"use client"
import Link from "next/link";
import styled from "styled-components";
import Image from "next/image";

const StyledMain = styled.main`
    background-color: #f2e9e4;
    height: 100vh;
    color: black;
`;

interface WeatherMainProps {
    children: React.ReactNode;
  }


export default function WeatherMain({ children }: WeatherMainProps) {
    return (
        <StyledMain>
            {children}
        </StyledMain>
    )
}