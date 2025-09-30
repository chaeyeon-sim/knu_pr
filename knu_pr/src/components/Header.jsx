import styled from "@emotion/styled";
import logoImage from "../assets/logoImage.png";
import {Link} from "react-router-dom";

const Header=()=> {
    const menuItems = [
        {name: "공지사항", path: "/notice"},
        {name: "매뉴얼(사용안내)", path: "/manual"},
        {name: "Q&A", path: "/qna"},
        {name: "비교과과정", path: "/program"},
        {name: "마이페이지", path: "/mypage"},
    ];
    return (
        <Container>
            <Content>
                <img src={logoImage} alt="경북대학교 학습관리시스템"></img>
                <Nav>
                    {menuItems.map((item, index)=>(
                        <Slink key = {item.name} to={item.path}>
                            {item.name}
                        </Slink>
                    ))}
                </Nav>
            </Content>
        </Container>
    );
};

export default Header;

const Container=styled.header`
    border-bottom: 1px solid #e0e0e0;
    font-family: "Noto Sans KR", sans-serif; 
`;

const Content=styled.div`
    display: flex;
    max-width: 1200px;
    margin: 0 auto;
    justify-content:space-between;
    align-items: center;
`;

const Nav=styled.nav`
    display: flex;
`;

const Slink=styled(Link)`
    width: 175px;
    text-align: center;
    text-decoration: none;
    color: #333;
    font-weight: 500;
    font-size: 17.6px;
    line-height: 85px;

    &:hover{
        background-color: #ddd;
    }
`;