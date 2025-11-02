"use client"
import Link from "next/link";
import styled from "styled-components";

const StyledFooter = styled.footer`
    background-color: #4a4e69;
    color: white;
    margin: auto;
    text-align: center;
`;

const StyledAnchor = styled.a`
    text-decoration: none;
`;


export default function Footer() {
    return (
        <StyledFooter>
            <p>All rights reserved by Valentina Mora  
                    <StyledAnchor href=""> Credits </StyledAnchor>
                     &#169;
            </p>
        </StyledFooter>
    )
}