import styled from "styled-components";
import { Row } from "antd";

export const WapperHeader = styled(Row)`
  padding: 10px 120px;
  background-color: #ffffff;
  border-bottom: 1px solid #00303F;
`;

export const TextHeader = styled.h2`
  color: #00A550;
  font-size: 20px;
  font-weight: bold;
  margin: 0;
`;

export const AccountHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
`;

export const ButtonSignUp = styled.button`
  padding: 6px 16px;
  border: 1px solid #00A550;
  background-color: #ffffff;
  color: #00A550;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;

  &:hover {
    background-color: #e6f7ec;
  }
`;

export const ButtonSignIn = styled.button`
  padding: 6px 16px;
  border: none;
  background-color: #00A550;
  color: #ffffff;
  border-radius: 20px;
  font-weight: 500;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;

  &:hover {
    background-color: #008844;
  }
`;

export const NavLink = styled.a`
  color: #00303F;
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.3s;

  &:hover {
    color: #00A550;
  }
`;