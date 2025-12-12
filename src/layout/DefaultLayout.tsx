import { useState } from 'react'
import { Layout } from 'antd'
const { Header, Sider, Content } = Layout
import styles from './DefaultLayout.module.css'
import { RiCollapseHorizontalLine, RiExpandHorizontalLine } from 'react-icons/ri'
import { AppContent, AppHeader, AppSiderbar } from '../components'

export default function DefaultLayout() {
  const [collapsed, setCollapsed] = useState(true)

  return (
    <Layout className="h-screen w-screen">
      <Header className={`bg-[#1F4DD8]`}>
        <AppHeader />
      </Header>
      <Layout>
        <Sider
          width={200}
          collapsible
          trigger={
            <div
              className={`w-full h-full bg-[#1F4DD8] flex items-center justify-center cursor-pointer`}
            >
              {collapsed ? (
                <RiExpandHorizontalLine size={30} />
              ) : (
                <RiCollapseHorizontalLine size={33} />
              )}
            </div>
          }
          collapsed={collapsed}
          collapsedWidth={70}
          className={`${styles.sider}`}
          onCollapse={setCollapsed}
        >
          <AppSiderbar />
        </Sider>
        <Content>
          <AppContent />
        </Content>
      </Layout>
    </Layout>
  )
}
