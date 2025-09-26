import { Menu } from "antd";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  return (
    <Menu mode="horizontal" selectedKeys={[location.pathname]}>
      <Menu.Item key="/"><Link to="/">Home</Link></Menu.Item>
      <Menu.Item key="/collection"><Link to="/collection">Collection</Link></Menu.Item>
      <Menu.Item key="/arena"><Link to="/arena">Arena</Link></Menu.Item>
    </Menu>
  );
}
