import { fireEvent, render, screen } from "@testing-library/react";
import { Form } from "antd";
import type { FormInstance } from "antd";

import { MediaTab } from "./MediaTab";
import type { MediaItem } from "../lib/types";

function createMediaFixture(): MediaItem[] {
  return [
    {
      id: 1,
      media_type: "image",
      original_name: "hero.jpg",
      storage_key: "media/image/hero.jpg",
      public_url: "https://example.com/hero.jpg",
      mime_type: "image/jpeg",
      ext: "jpg",
      size_bytes: 1234,
      status: "ready",
      storage_provider: "cos",
      created_at: "2026-04-06T10:00:00Z",
    },
    {
      id: 2,
      media_type: "video",
      original_name: "show.mp4",
      storage_key: "media/video/show.mp4",
      public_url: null,
      mime_type: "video/mp4",
      ext: "mp4",
      size_bytes: 4567,
      status: "uploaded",
      storage_provider: "cos",
      created_at: "2026-04-06T10:10:00Z",
    },
  ];
}

function renderMediaTab() {
  let mediaForm!: FormInstance;
  let mediaEditForm!: FormInstance;
  const openWorkspace = vi.fn();

  function Harness() {
    [mediaForm] = Form.useForm();
    [mediaEditForm] = Form.useForm();

    return (
      <MediaTab
        createMedia={() => {}}
        creatingMedia={false}
        creatingUploadPlan={false}
        deleteMedia={() => {}}
        deletingMediaId={null}
        filteredMedia={createMediaFixture()}
        generateMediaUploadPlan={() => {}}
        handleLocalFileChange={() => {}}
        lastUploadResult={null}
        mediaEditForm={mediaEditForm}
        mediaForm={mediaForm}
        mediaSearch=""
        mediaTypeFilter="all"
        mediaUploadPlan={null}
        openMediaEditor={() => {}}
        openWorkspace={openWorkspace}
        selectedMedia={null}
        setMediaSearch={() => {}}
        setMediaTypeFilter={() => {}}
        updateMedia={() => {}}
        updatingMediaId={null}
        uploadAndCreateMedia={() => {}}
        uploadingAndCreatingMedia={false}
        uploadingMediaFile={false}
        uploadMediaFileToCos={() => {}}
        closeMediaEditor={() => {}}
      />
    );
  }

  render(<Harness />);
  return { openWorkspace };
}

describe("MediaTab", () => {
  test("renders the media workspace actions and view switcher", () => {
    renderMediaTab();

    expect(screen.getByText("风采媒体工作台")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "上传素材" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "前台展示编排" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "网格视图" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "列表视图" })).toBeInTheDocument();
  });

  test("switches to list view and routes the curation shortcut through workspace callback", async () => {
    const { openWorkspace } = renderMediaTab();

    fireEvent.click(screen.getByRole("button", { name: "列表视图" }));
    fireEvent.click(screen.getByRole("button", { name: "前往风采媒体页编排" }));

    expect(openWorkspace).toHaveBeenCalledWith("portal:gallery");
    expect(screen.getByText("媒体资源总表")).toBeInTheDocument();
  }, 10000);
});
