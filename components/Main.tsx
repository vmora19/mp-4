"use client"
import Link from "next/link";
import styled from "styled-components";
import Image from "next/image";

const StyledMain = styled.main`
    background-color: #f2e9e4;
    height: 100vh;
    color: black;
`;

const SquareImage = styled(Image)`
  width: 250px;
  height: 250px;
  object-fit: cover;
  border-radius: 8px;
  padding-top: 15%;
  margin: auto;
`;

const StyledCity = styled.div`
    background-color: #22223b;
    width: 25%;
    margin-top: 10%;
    margin-left: 2%;
    margin-right: 2%;
    text-align: center;
    padding: 2% 2%;
`;

const StyledContainer = styled.div`
    display: flex;
    flex-direction: row;
`;

const StyledP = styled.p`
    font-variant-caps: small-caps;
    font-size: calc(4px + 2vw);
    color: white;
`;


export default function Main() {
    return (
        <StyledMain>
            <StyledContainer>
                <StyledCity>
                    <Link href={`/boston`}>
                        <StyledP>Boston</StyledP>
                        <SquareImage 
                            src="/boston.jpeg"
                            alt="boston skyline"
                            width={300}
                            height={300}
                        />
                    </Link>  
                </StyledCity>
                
                <StyledCity>
                    <Link href={`/new-york`}>
                        <StyledP>New York</StyledP> 
                        <SquareImage 
                            src="/york.jpeg"
                            alt="new york skyline"
                            width={300}
                            height={300}
                        />
                    </Link>
                   
                </StyledCity>
                
                <StyledCity>
                    <Link href={`/chicago`}>
                        <StyledP>Chicago</StyledP>
                        <SquareImage 
                            src="/chicago.jpeg"
                            alt="chicago skyline"
                            width={300}
                            height={300}
                        />
                    </Link>
                </StyledCity>
                
                <StyledCity>
                    <Link href={"/los-angeles"}>
                       <StyledP>Los Angeles</StyledP>
                        <SquareImage 
                            src="/los-angeles.jpeg"
                            alt="los angeles skyline"
                            width={300}
                            height={300}
                        /> 
                    </Link>
                </StyledCity>
            </StyledContainer>
        </StyledMain>
    )
}