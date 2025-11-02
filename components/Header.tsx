"use client"
import Link from "next/link";
import styled from "styled-components";

const StyledH1 = styled.h1`
    font-size: calc(4px + 2vw);
    font-family: Garamond, serif;
    padding: 1% 0;
`;

const StyledHeader = styled.header`
    background-color: #4a4e69;
    color: white;
    margin: auto;
    text-align: center;
`;

const StyledLink = styled(Link)`
    text-decoration: none;

`;

const StyledLi = styled.li`
    padding: 1% 0;
    font-size: calc(5px + 1vw);
    font-family: Garamond, serif;

    &:hover {
        background-color: #9a8c98;
        transition: color 0.3s ease;
    }
`;


export default function Header() {
    return (
        <StyledHeader>
            <StyledH1>The Weather of the Biggest Cities Around!</StyledH1>
            <nav>
                <ul>
                    <StyledLi>
                        <StyledLink href={`/`}>Home</StyledLink>
                    </StyledLi>
                </ul>
            </nav>
        </StyledHeader>
    )
}