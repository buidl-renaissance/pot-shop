import { useEffect, useState } from "react";
import styled from "styled-components";

const REGISTRY_BLOCK_URL =
  "https://registry.builddetroit.xyz/api/registry/blocks/russell-industrial-center";

const Block = styled.section`
  width: min(960px, 100%);
  margin: 0 auto;
  padding: 8px 0 12px;
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  font-family: var(--font-display), serif;
  font-weight: 560;
  font-size: clamp(1.45rem, 3vw, 2rem);
  letter-spacing: -0.03em;
  color: #f6f1e8;
`;

const Kicker = styled.span`
  display: block;
  margin-top: 10px;
  color: #e7b089;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 700;
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 104px;
  text-decoration: none;
  color: #f6f1e8;

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #e7b089;
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid #c47a52;
  overflow: hidden;
  background: #f6f1e8;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
`;

export default function BlockMembers({ current }) {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    let cancel = false;
    fetch(REGISTRY_BLOCK_URL)
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data) => {
        if (cancel) return;
        const list = data.block?.members ?? [];
        const here = window.location.hostname.replace(/^www\./, "");
        setMembers(
          list.filter((member) => {
            if (!member.logoUrl || member.slug === current) return false;
            try {
              const host = new URL(member.websiteUrl).hostname.replace(/^www\./, "");
              return host !== here;
            } catch {
              return true;
            }
          })
        );
      })
      .catch(() => {
        if (!cancel) setMembers([]);
      });
    return () => {
      cancel = true;
    };
  }, [current]);

  return (
    <Block>
      <Title>Russell Industrial Center</Title>
      <Kicker>Block Members</Kicker>
      <Row aria-label="Block Members">
        {members.map((member) => (
          <Tile key={member.slug} href={member.websiteUrl}>
            <Icon aria-hidden="true">
              <img src={member.logoUrl} alt="" width={66} height={66} />
            </Icon>
            <Name>{member.name}</Name>
          </Tile>
        ))}
      </Row>
    </Block>
  );
}
