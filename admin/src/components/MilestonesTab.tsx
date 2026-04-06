import { Button, Card, Col, Form, Input, List, Row, Select, Space, Tag } from "antd";
import type { FormInstance } from "antd";

import { milestoneStatusOptions } from "../lib/constants";
import type { MilestoneDraft, MilestoneItem } from "../lib/types";

type MilestonesTabProps = {
  milestones: MilestoneItem[];
  milestoneForm: FormInstance<MilestoneDraft>;
  milestoneEditForm: FormInstance<MilestoneDraft>;
  selectedMilestone: MilestoneItem | null;
  creatingMilestone: boolean;
  updatingMilestoneId: number | null;
  deletingMilestoneId: number | null;
  createMilestone: (values: MilestoneDraft) => void | Promise<void>;
  updateMilestone: (values: MilestoneDraft) => void | Promise<void>;
  openMilestoneEditor: (item: MilestoneItem) => void;
  closeMilestoneEditor: () => void;
  deleteMilestone: (item: MilestoneItem) => void | Promise<void>;
  translateMilestone: (item: MilestoneItem, mode: "generate" | "regenerate") => void | Promise<void>;
  translatingMilestoneId: number | null;
};

export function MilestonesTab({
  milestones,
  milestoneForm,
  milestoneEditForm,
  selectedMilestone,
  creatingMilestone,
  updatingMilestoneId,
  deletingMilestoneId,
  createMilestone,
  updateMilestone,
  openMilestoneEditor,
  closeMilestoneEditor,
  deleteMilestone,
  translateMilestone,
  translatingMilestoneId,
}: MilestonesTabProps) {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} xl={10}>
        <Space className="stack-panel" direction="vertical" size={16}>
          <Card title="新建里程碑">
            <Form
              form={milestoneForm}
              initialValues={{
                status: "draft",
                is_highlight: false,
                sort_order: 0,
              }}
              layout="vertical"
              onFinish={(values) => void createMilestone(values)}
            >
              <Form.Item label="标题" name="title" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="英文标题" name="title_en">
                <Input />
              </Form.Item>
              <Form.Item label="事件日期" name="event_date" rules={[{ required: true }]}>
                <Input placeholder="2026-03-21" />
              </Form.Item>
              <Form.Item label="地点" name="location">
                <Input />
              </Form.Item>
              <Form.Item label="英文地点" name="location_en">
                <Input />
              </Form.Item>
              <Form.Item label="分类" name="category">
                <Input placeholder="荣誉 / 演出 / 节点" />
              </Form.Item>
              <Form.Item label="描述" name="description">
                <Input.TextArea rows={4} />
              </Form.Item>
              <Form.Item label="英文描述" name="description_en">
                <Input.TextArea rows={4} />
              </Form.Item>
              <Form.Item label="排序" name="sort_order">
                <Input type="number" />
              </Form.Item>
              <Form.Item label="状态" name="status">
                <Select options={milestoneStatusOptions} />
              </Form.Item>
              <Form.Item label="首页高亮" name="is_highlight">
                <Select
                  options={[
                    { label: "否", value: false },
                    { label: "是", value: true },
                  ]}
                />
              </Form.Item>
              <Button block htmlType="submit" loading={creatingMilestone} type="primary">
                创建里程碑
              </Button>
            </Form>
          </Card>

          {selectedMilestone ? (
            <Card
              extra={<Button onClick={closeMilestoneEditor}>关闭编辑</Button>}
              title={`编辑里程碑：${selectedMilestone.title}`}
            >
              <Space style={{ marginBottom: 16 }}>
                <Tag color="blue">英文状态：{selectedMilestone.translation_status_en}</Tag>
                <Button
                  loading={translatingMilestoneId === selectedMilestone.id}
                  onClick={() =>
                    void translateMilestone(
                      selectedMilestone,
                      selectedMilestone.title_en || selectedMilestone.description_en || selectedMilestone.location_en
                        ? "regenerate"
                        : "generate",
                    )
                  }
                >
                  {selectedMilestone.title_en || selectedMilestone.description_en || selectedMilestone.location_en
                    ? "重新翻译英文"
                    : "生成英文草稿"}
                </Button>
              </Space>
              <Form
                form={milestoneEditForm}
                layout="vertical"
                onFinish={(values) => void updateMilestone(values)}
              >
                <Form.Item label="标题" name="title" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
                <Form.Item label="英文标题" name="title_en">
                  <Input />
                </Form.Item>
                <Form.Item label="事件日期" name="event_date" rules={[{ required: true }]}>
                  <Input />
                </Form.Item>
                <Form.Item label="地点" name="location">
                  <Input />
                </Form.Item>
                <Form.Item label="英文地点" name="location_en">
                  <Input />
                </Form.Item>
                <Form.Item label="分类" name="category">
                  <Input />
                </Form.Item>
                <Form.Item label="描述" name="description">
                  <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item label="英文描述" name="description_en">
                  <Input.TextArea rows={4} />
                </Form.Item>
                <Form.Item label="排序" name="sort_order">
                  <Input type="number" />
                </Form.Item>
                <Form.Item label="状态" name="status">
                  <Select options={milestoneStatusOptions} />
                </Form.Item>
                <Form.Item label="首页高亮" name="is_highlight">
                  <Select
                    options={[
                      { label: "否", value: false },
                      { label: "是", value: true },
                    ]}
                  />
                </Form.Item>
                <Button
                  block
                  htmlType="submit"
                  loading={updatingMilestoneId === selectedMilestone.id}
                  type="primary"
                >
                  保存里程碑
                </Button>
              </Form>
            </Card>
          ) : null}
        </Space>
      </Col>
      <Col xs={24} xl={14}>
        <Card title="里程碑列表">
          <List
            dataSource={milestones}
            locale={{ emptyText: "当前还没有里程碑内容" }}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  title={
                    <Space wrap>
                      <span>{item.title}</span>
                      <Tag>{item.status}</Tag>
                      {item.is_highlight ? <Tag color="gold">highlight</Tag> : null}
                    </Space>
                  }
                  description={
                    <div className="meta-stack">
                      <span>{item.event_date}</span>
                      <span>{item.location ?? "未填写地点"}</span>
                      <span>{item.category ?? "未分类"}</span>
                      <span>{item.description ?? "暂无描述"}</span>
                    </div>
                  }
                />
                <Space wrap className="list-actions">
                  <Button onClick={() => openMilestoneEditor(item)}>编辑</Button>
                  <Button
                    danger
                    loading={deletingMilestoneId === item.id}
                    onClick={() => void deleteMilestone(item)}
                  >
                    删除
                  </Button>
                </Space>
              </List.Item>
            )}
          />
        </Card>
      </Col>
    </Row>
  );
}
