import {
  AppstoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
  DropboxOutlined,
  FilterOutlined,
  FolderOpenOutlined,
  ImportOutlined,
  InboxOutlined,
  LeftOutlined,
  MoreOutlined,
  PlusOutlined,
  SaveOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  SettingOutlined,
  SlidersOutlined,
  SnippetsOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Checkbox,
  Layout,
  Menu,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const rowData = Array.from({ length: 13 }).map((_, i) => ({
  key: String(i + 1),
  materialName: '刚性线路板光板',
  materialNo: '1351000P3T0B1',
  description: '线路板_刚性线路板_刚性线路板光板_8850_GLB_单板_TOB_3_6_3',
  version: i % 3 === 0 ? 'A.2' : 'A.1',
  category: ['空调', '冰箱', '洗衣机'][i % 3],
  source: '原生',
}));

const columns = [
  {
    title: '',
    dataIndex: 'materialName',
    width: 820,
    render: (_, record) => (
      <div className="material-main">
        <Space size={10}>
          <Tag color="purple" className="badge-tag">
            P
          </Tag>
          <Text strong>{record.materialName}</Text>
          <Tag color="blue" bordered={false} className="published-tag">
            <CheckCircleOutlined /> 已发布
          </Tag>
        </Space>
        <div className="material-subline">
          <Text type="secondary">{record.materialNo}</Text>
          <span>•</span>
          <Text type="secondary">{record.description}</Text>
          <span>•</span>
          <Text type="secondary">{record.version}</Text>
        </div>
      </div>
    ),
  },
  {
    title: '',
    dataIndex: 'category',
    width: 320,
    render: (_, record) => (
      <Space size={10}>
        <Tag bordered className="status-pill">{`${record.category} · ${record.source}`}</Tag>
        <Tag bordered className="status-pill" icon={<SafetyCertificateOutlined style={{ color: '#2f5fff' }} />}>
          优选
        </Tag>
        <Tag bordered className="status-pill" icon={<SafetyCertificateOutlined style={{ color: '#45b36b' }} />}>
          验证
        </Tag>
      </Space>
    ),
  },
  {
    title: '',
    dataIndex: 'owner',
    width: 120,
    align: 'right',
    render: () => (
      <Space>
        <Avatar size={28} style={{ backgroundColor: '#d4edcc', color: '#4d8c3a' }}>
          A
        </Avatar>
        <Avatar size={24}>张</Avatar>
        <Button type="text" icon={<MoreOutlined />} />
      </Space>
    ),
  },
];

const topTabs = [
  '全部物料',
  '空调',
  '冰箱',
  '洗衣机',
  '样品确认列表',
  '我创建的',
];

export default function App() {
  return (
    <Layout className="page-layout">
      <Sider width={72} className="left-rail">
        <div className="logo">IPD</div>
        <Menu
          mode="inline"
          defaultSelectedKeys={['material']}
          items={[
            { key: 'search', icon: <SearchOutlined />, label: '' },
            { key: 'need', icon: <AppstoreOutlined />, label: '' },
            { key: 'pay', icon: <SnippetsOutlined />, label: '' },
            { key: 'biz', icon: <ClockCircleOutlined />, label: '' },
            { key: 'tool', icon: <ToolOutlined />, label: '' },
            { key: 'material', icon: <DropboxOutlined />, label: '' },
            { key: 'setting', icon: <SettingOutlined />, label: '' },
          ]}
        />
      </Sider>

      <Sider width={220} className="left-menu">
        <div className="collapse-btn">
          <LeftOutlined /> 收起
        </div>
        <div className="fav-link">收藏</div>
        <div className="section-title">物料库</div>
        <Menu
          mode="inline"
          defaultSelectedKeys={['material-list']}
          items={[
            { key: 'all', label: '全部' },
            { key: 'material-list', label: '物料' },
            { key: 'bom', label: 'BOM' },
            { key: 'drawing', label: '图纸' },
            { key: 'sim', label: '仿真' },
            { key: 'craft', label: '工艺' },
          ]}
        />
      </Sider>

      <Layout>
        <Header className="top-header">
          <div className="header-title">物料</div>
          <Space>
            <Button icon={<ImportOutlined />}>导入物料</Button>
            <Button type="primary" icon={<PlusOutlined />}>
              新建物料
            </Button>
          </Space>
        </Header>

        <Content className="main-content">
          <div className="tabs-row">
            <Space size={10} wrap>
              {topTabs.map((tab, idx) => (
                <Button
                  key={tab}
                  className={idx === 0 ? 'top-tab active' : 'top-tab'}
                  icon={idx === 0 ? <InboxOutlined /> : <FolderOpenOutlined />}
                >
                  {tab}
                </Button>
              ))}
              <Button className="top-tab icon-only" icon={<PlusOutlined />} />
            </Space>
          </div>

          <div className="panel">
            <div className="filter-row">
              <Space size={8} wrap>
                <Button icon={<FilterOutlined />}>筛选</Button>
                <Tag closable className="filter-chip">业务线类型 等于 原生</Tag>
                <Tag closable className="filter-chip">业务线 包含 空调/冰箱</Tag>
                <Tag closable className="filter-chip">版本状态 等于 有效</Tag>
                <Button type="text" icon={<DeleteOutlined />} />
              </Space>
              <Space>
                <Button icon={<SlidersOutlined />}>展示</Button>
                <Button icon={<SaveOutlined />}>存为视图</Button>
              </Space>
            </div>

            <div className="list-head">
              <Space>
                <Checkbox defaultChecked />
                <Tag className="selection-badge">P</Tag>
                <Text strong>刚性线路板光板</Text>
                <Tag className="published-tag" bordered={false}>
                  <CheckCircleOutlined /> 已发布
                </Tag>
              </Space>
            </div>

            <Table
              rowSelection={{
                defaultSelectedRowKeys: rowData.map((i) => i.key),
                columnWidth: 44,
                fixed: true,
              }}
              columns={columns}
              dataSource={rowData}
              pagination={false}
              className="material-table"
              showHeader={false}
              rowClassName={() => 'material-row'}
            />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
