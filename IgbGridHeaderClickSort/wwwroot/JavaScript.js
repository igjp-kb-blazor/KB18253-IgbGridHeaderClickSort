export const attachSortOnHeaderClick = (containerId) => {
    const container = document.querySelector("#" + containerId);
    if (!container) return;

    container.addEventListener("click", (event) => {
        // フィルターアイコンクリックは無視
        if (event.target.closest(".igx-icon.material-icons")) return;

        // Shadow DOM を含むパスから IGX-GRID-HEADER を探す
        const header = event.composedPath()
            .find((el) => el.tagName === "IGX-GRID-HEADER");
        if (!header) return;

        // ヘッダーキャプションを取得
        const headerCaption = header
            .querySelector(".igx-grid-th__title")
            ?.childNodes[0]?.textContent?.trim();
        if (!headerCaption) return;

        const grid = container.querySelector("igc-grid");

        // 対応する列を探す（header → field の順でフォールバック）
        const col = grid.columns.find(
            (col) => col.header === headerCaption || col.field === headerCaption
        );

        if (!col?.sortable) return;

        header.querySelector(".sort-icon")?.click();
    }, true);
};