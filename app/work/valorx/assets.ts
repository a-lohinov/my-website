import type { CaseImage } from "../components";

export const assets = {
  productArchitecture: {
    src: "/images/valorx/product-architecture.webp",
    width: 2172,
    height: 724,
    alt: "Salesforce data connected to Wave Embedded and the Wave Browser Extension.",
  },
  coreWorkflow: {
    src: "/images/valorx/core-workflow.webp",
    width: 2172,
    height: 724,
    alt: "",
  },
  heroGrid: {
    src: "/images/valorx/hero-grid.webp",
    width: 1600,
    height: 950,
    alt: "Salesforce opportunities in a Valorx Wave grid with filters, formatting and row-level details",
  },
  salesGrid: {
    src: "/images/valorx/sales-grid.avif",
    width: 2421,
    height: 1227,
    alt: "Wave Embedded inside Salesforce, showing account sales agreements and editable forecast quantities",
  },
  workspaceGrid: {
    src: "/images/valorx/workspace-grid.webp",
    width: 1287,
    height: 707,
    alt: "Wave Browser Extension grid workspace with records, field columns and a spreadsheet toolbar",
  },
  gridPicker: {
    src: "/images/valorx/grid-picker.webp",
    width: 581,
    height: 465,
    alt: "Embedded grid picker showing a Global Grid and an indented personal custom grid",
  },
  wizardStart: {
    src: "/images/valorx/wizard-start.webp",
    width: 1237,
    height: 488,
    alt: "The Wave Embedded Grid Wizard offers List View, Salesforce Report and Scratch Build as starting points",
  },
  personalPoster: {
    src: "/images/valorx/personal-poster.webp",
    width: 1280,
    height: 720,
    alt: "A personal grid listed under its parent Global Grid in the Embedded grid picker",
  },
  filterBuilder: {
    src: "/images/valorx/filter-builder.webp",
    width: 867,
    height: 567,
    alt: "Wave filter-decision panel with a condition group and an Apply action",
  },
  bulkPoster: {
    src: "/images/valorx/bulk-poster.webp",
    width: 1524,
    height: 900,
    alt: "Wave Mass Modifier dialog shown above a selected range of close dates",
  },
  massModifier: {
    src: "/images/valorx/mass-modifier.webp",
    width: 792,
    height: 228,
    alt: "Mass Modifier controls showing the selected field, affected range, operation and Apply action",
  },
  editSelection: {
    src: "/images/valorx/edit-selection.webp",
    width: 866,
    height: 401,
    alt: "Selected Close Date cells in a Wave data grid",
  },
  reviewPoster: {
    src: "/images/valorx/review-poster.webp",
    width: 1524,
    height: 899,
    alt: "Preview Changes displaying original and new values for pending Salesforce updates",
  },
  reviewDetail: {
    src: "/images/valorx/review-detail.webp",
    width: 1378,
    height: 467,
    alt: "Preview Changes close-up with original values, new values and a revert column",
  },
  saveSummary: {
    src: "/images/valorx/save-summary.webp",
    width: 573,
    height: 397,
    alt: "A successful save summary inside the Valorx Wave grid",
  },
  validationPoster: {
    src: "/images/valorx/validation-poster.webp",
    width: 1280,
    height: 720,
    alt: "Salesforce picklist errors marked in red with a Wave Save Summary",
  },
  validationDetail: {
    src: "/images/valorx/validation-detail.webp",
    width: 894,
    height: 572,
    alt: "Rejected picklist values highlighted beside the Wave Save Summary",
  },
  importErrors: {
    src: "/images/valorx/import-errors.webp",
    width: 1459,
    height: 647,
    alt: "Smart Import draft with visible errors, draft records and the Import Stats panel",
  },
  restorePoster: {
    src: "/images/valorx/restore-poster.webp",
    width: 1280,
    height: 771,
    alt: "Wave Browser Extension Handle Duplicates dialog during a configuration restore",
  },
  restoreConflict: {
    src: "/images/valorx/restore-conflict.webp",
    width: 1155,
    height: 428,
    alt: "Duplicate grid row with Create new copy, Overwrite and Skip choices",
  },
  restoreResult: {
    src: "/images/valorx/restore-result.webp",
    width: 1103,
    height: 373,
    alt: "Restore Details showing the status and message for each restored grid",
  },
  permissions: {
    src: "/images/valorx/permissions.webp",
    width: 1251,
    height: 569,
    alt: "Wave Embedded Grid Wizard Permissions tab with the Users, Permission Sets and Profiles views",
  },
  relatedLists: {
    src: "/images/valorx/related-lists.webp",
    width: 1280,
    height: 469,
    alt: "Display Options in Grid Wizard with reordering controls for related lists",
  },
  formattingGrid: {
    src: "/images/valorx/formatting-grid.webp",
    width: 1524,
    height: 899,
    alt: "Wave conditional formatting criteria above a grid with colored cells",
  },
  headerMenu: {
    src: "/images/valorx/header-menu.webp",
    width: 884,
    height: 540,
    alt: "Column-level menu and searchable options beside a Wave data column",
  },
  gridToolbar: {
    src: "/images/valorx/grid-toolbar.webp",
    width: 1600,
    height: 185,
    alt: "Wave spreadsheet toolbar, column headers and visible rows in the Opportunities grid",
  },
} satisfies Record<string, CaseImage>;

export const recordings = {
  bulkEdit: {
    video: "/images/valorx/bulk-edit.mp4",
    webm: "/images/valorx/bulk-edit.webm",
    poster: assets.bulkPoster,
    label: "Mass Modifier applies an edit across selected records.",
  },
  personalGrid: {
    video: "/images/valorx/personal-grid.mp4",
    webm: "/images/valorx/personal-grid.webm",
    poster: assets.personalPoster,
    label: "A permitted edit creates a custom grid. The recording shows the rename step and where the copy appears.",
  },
  reviewChanges: {
    video: "/images/valorx/review-changes.mp4",
    webm: "/images/valorx/review-changes.webm",
    poster: assets.reviewPoster,
    label: "Pending values are compared, a change is reverted and the remaining changes are saved.",
  },
  picklistValidation: {
    video: "/images/valorx/picklist-validation.mp4",
    webm: "/images/valorx/picklist-validation.webm",
    poster: assets.validationPoster,
    label: "A save is attempted. Salesforce rejects some values, and Wave highlights the affected cells.",
  },
  restoreGrid: {
    video: "/images/valorx/restore-grid.mp4",
    webm: "/images/valorx/restore-grid.webm",
    poster: assets.restorePoster,
    label: "A backup is selected, a duplicate grid is handled, and Restore Details reports the results.",
  },
};
