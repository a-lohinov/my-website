import Image from "next/image";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../../site-shell";
import { CaseEditorial, CaseHero, CaseMedia, CaseNavigation, CaseSection, CaseStats } from "../components";
import { CaseWorkflow, EnterpriseArchitecture, EnterpriseFeature } from "../enterprise-components";
import { assets, recordings } from "./assets";
import "../case-study.css";
import "./valorx.css";

const description = "An enterprise UI/UX case study for Valorx Wave, a spreadsheet interface for Salesforce. From configuring shared grids to managing data changes and restoring grid setups.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lohinov.com"),
  title: "Valorx Wave enterprise product design | Alex Lohinov",
  description,
  alternates: { canonical: "/work/valorx" },
  openGraph: {
    type: "article",
    title: "Valorx Wave enterprise product design",
    description,
    url: "/work/valorx",
    images: [{
      url: assets.heroGrid.src,
      width: assets.heroGrid.width,
      height: assets.heroGrid.height,
      alt: assets.heroGrid.alt,
    }],
  },
  twitter: { card: "summary_large_image" },
};

const project = [
  { label: "Role", value: "UI/UX designer" },
  { label: "Scope", value: "End-to-end product design" },
  { label: "Industry", value: "Enterprise software / CRM" },
  { label: "Product", value: "B2B SaaS" },
  { label: "Platform", value: "Salesforce app, Chrome and Edge" },
  { label: "Status", value: "Live commercial product" },
];

const outcomes = [
  { value: "5–10×", label: "Faster mass edits vs. native Salesforce", source: "Swoop customer story" },
  { value: "75%", label: "Shorter monthly forecast cycle", source: "CMC customer story" },
  { value: "2 → 65", label: "Active grids from 2023 to 2026", source: "NVIDIA customer story" },
  { value: "7 → 27", label: "Active grids from 2024 to 2026", source: "Qualcomm customer story" },
];

const objectives = [
  ["Efficiency", "Keep repeated changes in the grid so teams can update a set of records together."],
  ["Clarity", "Give dense datasets a visible structure through field labels, grouping and filters."],
  ["Control", "Keep the scope of an edit and its save outcome visible."],
  ["Flexibility", "Let people adapt a working view within shared access rules."],
  ["Consistency", "Use the same cues for selecting, editing and confirming across workflows."],
  ["Scalability", "Give admins a clear place for advanced settings so routine work stays approachable."],
];

const architecture = [
  {
    name: "Wave Embedded",
    delivery: "Managed Salesforce application. Grids can be published to Salesforce pages.",
    configuration: "Designers use Grid Wizard to set fields, filters, actions and access.",
    runtime: "Standard users open published grids and, where enabled, create personal copies in the Grid Picker.",
  },
  {
    name: "Wave Browser Extension",
    delivery: "Chrome and Edge extension. Users sign in with Salesforce and work in a separate browser workspace.",
    configuration: "Users configure eligible custom grids. Admins manage shared settings and permissions.",
    runtime: "Open Salesforce views or reports from the grid workspace, or use saved custom views in My Grids.",
  },
];

const workflow = [
  { label: "Access data", description: "Choose a relevant grid. In Embedded, the picker keeps personal copies under the shared parent.", image: assets.gridPicker },
  { label: "Organize records", description: "Use filters and sorting to define the working set before selecting cells.", image: assets.filterBuilder },
  { label: "Edit in bulk", description: "Select a range and edit it in place or apply a shared field value.", image: assets.editSelection },
  { label: "Validate changes", description: "Compare originals with pending values. Revert individual edits when the draft needs a correction.", image: assets.reviewDetail },
  { label: "Review and save", description: "Commit the remaining changes. The save summary shows where Salesforce accepted the update or returned an error.", image: assets.saveSummary },
];

const twoColumnSize = "(max-width: 760px) calc(100vw - 48px), 620px";

export default function ValorxCaseStudy() {
  return (
    <>
      <SiteHeader caseStudy />
      <main className="site-content case-study wave-study">
        <CaseHero
          name="VALORX"
          productName="Valorx Wave"
          summary="Spreadsheet interactions for complex Salesforce work."
          description="Designing a workspace where teams can configure, edit and review CRM data at scale."
          metadata={project}
          image={assets.heroGrid}
          visual={
            <div className="wave-hero-assembly">
              <CaseMedia media={assets.heroGrid} priority inspect="the opportunity grid" />
              <div className="wave-floating-panel case-media-frame">
                <Image {...assets.massModifier} sizes="(max-width: 640px) 45vw, 450px" />
              </div>
            </div>
          }
        />

        <CaseSection id="overview" label="Overview">
          <CaseEditorial title="A familiar interface for complex business operations.">
            <p>Revenue operations teams, account managers and Salesforce admins use Wave to work across many records at once. The same grid can support updating a pipeline, reconciling data or preparing a forecast review.</p>
            <p>Spreadsheet conventions give teams a starting point they already know. Salesforce remains the source of record data, field types and permissions.</p>
          </CaseEditorial>
          <CaseMedia media={assets.salesGrid} inspect="the sales agreements grid" className="wave-inset-media" />
        </CaseSection>

        <CaseSection id="product-impact" label="Product impact">
          <CaseStats items={outcomes} />
          <p className="case-note">Customer outcomes reported by Valorx for deployments of Wave.</p>
        </CaseSection>

        <CaseSection id="contribution" label="My contribution">
          <CaseEditorial title="I owned the end-to-end UI/UX design work for Wave.">
            <p>At Konexta Agency, I worked with Valorx’s product and engineering teams and the agency design team. I mapped flows, explored interface alternatives and extended existing components. Handoff covered empty, loading, error and partial-success states.</p>
            <p>My work included Grid Wizard and permissions, separating personal configurations from shared grids, and making backup and restore decisions clear at the point of conflict.</p>
          </CaseEditorial>
        </CaseSection>

        <CaseSection id="challenge" label="The challenge">
          <div className="wave-challenge">
            <div className="case-copy">
              <p className="case-statement">Make dense data manageable.</p>
              <p>Editing across Salesforce records can turn a single operation into several page visits. A grid reduces that movement, but it also puts many fields, types and actions on screen together.</p>
              <p>Familiar selection and editing need to work within CRM permissions and validation. The interface has to make both the scope of a change and the state of the data clear before a team relies on it.</p>
            </div>
            <CaseMedia media={assets.workspaceGrid} inspect="the extension workspace" sizes={twoColumnSize} />
          </div>
        </CaseSection>

        <CaseSection id="objectives" label="Design objectives">
          <dl className="wave-objectives">
            {objectives.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection id="architecture" label="Product architecture">
          <CaseEditorial title="Two entry points into Salesforce data.">
            <p>Embedded brings grids into Salesforce pages. The Browser Extension gives teams a separate browser workspace. Both give users record-editing tools and reserve configuration decisions for the relevant permissions and edition.</p>
          </CaseEditorial>
          <EnterpriseArchitecture source="Salesforce objects, records and field access" lanes={architecture} />
        </CaseSection>

        <CaseSection id="workflow" label="Core workflow">
          <CaseEditorial title="From a working set to a confirmed update.">
            <p>A representative record update across Wave’s documentation. The illustrated steps pair a shared-grid starting point with editing, error feedback and save states.</p>
          </CaseEditorial>
          <CaseWorkflow steps={workflow} />
        </CaseSection>

        <CaseSection id="decisions" label="Design decisions">
          <div className="wave-decisions">
            <EnterpriseFeature
              id="grid-interaction"
              title="A spreadsheet model, with CRM constraints."
              summary={<>
                <p>A range selection can replace several record visits, but it has to remain clear which records and which field the next operation affects. Wave supports inline editing, copy and paste, drag-fill and a Mass Modifier above the working grid.</p>
                <p>Familiar commands stay close to the cells. The modifier makes the field, operation and value explicit before applying the edit across a range.</p>
              </>}
            >
              <CaseMedia media={recordings.bulkEdit} caption="Mass Modifier updates the selected records in one operation." />
            </EnterpriseFeature>

            <EnterpriseFeature
              id="personal-grids"
              title="One shared grid, room for personal work."
              summary={<>
                <p>A team can depend on a Global Grid while individual users need different views. I separated the personal copy from the shared original and designed distinct states for editing, sharing and deleting it.</p>
                <p>Embedded places the custom copy under its parent grid. Creation and sharing depend on permissions. I worked through the limit of ten copies and the separate confirmation needed when deleting a shared grid would affect dependent copies.</p>
              </>}
              layout="split"
            >
              <CaseMedia media={recordings.personalGrid} caption="A permitted edit creates a personal grid that appears under the Global Grid." sizes={twoColumnSize} />
            </EnterpriseFeature>

            <EnterpriseFeature
              id="organize-data"
              title="Keep filter logic near the data."
              summary={<>
                <p>A team often needs a smaller set of records before it can act on them. Wave puts search and sort at the grid level and expands the filter builder for multiple conditions and groups.</p>
                <p>Showing the field, operator and value together helps users verify the logic. An explicit Apply action keeps the current rows in view while the conditions are still being assembled.</p>
              </>}
              layout="reverse"
            >
              <CaseMedia
                media={assets.filterBuilder}
                inspect="the filter builder"
                sizes={twoColumnSize}
                annotations={[
                  { title: "Condition group.", text: "Related criteria remain visible together.", x: 12, y: 56 },
                  { title: "Apply.", text: "The working set updates when the user commits the filter.", x: 81, y: 94 },
                ]}
              />
            </EnterpriseFeature>

            <EnterpriseFeature
              id="review-and-validation"
              title="Make the consequences of Save visible."
              summary={<>
                <p>Preview Changes makes the difference between the original and pending value visible. Users can revert specific pending edits there. After Save, the summary and cell-level feedback show which updates Salesforce accepted.</p>
                <p>Some restricted values surface after Salesforce responds. Smart Import has a separate draft stage for mapping fields and resolving visible errors before committing the import.</p>
              </>}
            >
              <div className="wave-review-pair">
                <CaseMedia media={recordings.reviewChanges} caption="Compare pending changes, revert one item, then save the remaining edits." sizes={twoColumnSize} />
                <CaseMedia media={assets.importErrors} inspect="Smart Import validation" sizes={twoColumnSize} />
              </div>
            </EnterpriseFeature>

            <EnterpriseFeature
              id="recovery"
              title="Keep the restore decision on the affected grid."
              summary={<>
                <p>A batch restore can complete some items and still need a decision on a duplicate. I separated unresolved items from the results summary and kept Create new copy, Overwrite and Skip on the affected row.</p>
                <p>Backup &amp; Restore brings back grid configuration, including fields, filters and related lists. The pending-changes revert applies to unsaved cell edits. Each operation has a different scope and result to communicate.</p>
              </>}
            >
              <div className="wave-recovery-pair">
                <CaseMedia media={recordings.restoreGrid} caption="The restore recording shows a duplicate decision and the results by grid." sizes={twoColumnSize} />
                <CaseMedia media={assets.restoreResult} inspect="the restore results" sizes={twoColumnSize} />
              </div>
            </EnterpriseFeature>

            <EnterpriseFeature
              id="configuration"
              title="Show what a configuration will change."
              summary={<>
                <p>Grid Wizard brings together fields, filters, related lists and permissions. I explored a preview beneath the configuration controls so designers could see what a choice would change while staying in the current step.</p>
                <p>Permissions use a dedicated step. Grouping users, permission sets and profiles keeps publishing decisions in one place and leaves the runtime grid focused on working with records.</p>
              </>}
              layout="split"
            >
              <div className="wave-config-stack">
                <CaseMedia media={assets.wizardStart} inspect="the Grid Wizard" sizes={twoColumnSize} />
                <CaseMedia media={assets.permissions} inspect="Grid Wizard permissions" sizes={twoColumnSize} />
              </div>
            </EnterpriseFeature>
          </div>
        </CaseSection>

        <CaseSection id="visual-language" label="Visual language">
          <CaseEditorial title="Let emphasis carry meaning in a dense grid.">
            <p>Neutral rows and fine dividers keep long tables scannable. Purple marks controls and selected states in the illustrated release. Formatting colors take their meaning from the configured rule, while failed values can be marked at the cell.</p>
            <p>Keeping column labels close to their values gives formatted stages, dates and amounts a stable place to read.</p>
          </CaseEditorial>
          <CaseMedia
            media={assets.formattingGrid}
            inspect="the formatted opportunities grid"
            annotations={[
              { title: "Rule builder.", text: "The criteria stay next to a live grid.", x: 70, y: 26 },
              { title: "Formatted cells.", text: "Color is applied where the relevant value is read.", x: 21, y: 39 },
            ]}
          />
        </CaseSection>

        <CaseSection id="design-system" label="Design system">
          <CaseEditorial title="Repeat the controls people use to understand scope.">
            <p>I extended existing Wave components for configuration and recovery states. These published examples show how the toolbar, field menu and per-item decision patterns work at different levels of the interface.</p>
          </CaseEditorial>
          <div className="wave-system-board">
            <CaseMedia
              media={assets.gridToolbar}
              inspect="the grid toolbar"
              className="wave-system-wide"
              annotations={[
                { title: "Grid-level commands.", text: "The toolbar holds controls for filtering, ordering and editing the working set.", x: 37, y: 22 },
                { title: "Column context.", text: "Headers connect the controls to the fields people scan and edit.", x: 64, y: 63 },
              ]}
            />
            <CaseMedia media={assets.headerMenu} inspect="the column menu" caption="Column menu · actions near the affected field" sizes={twoColumnSize} />
            <CaseMedia media={assets.restoreConflict} inspect="the duplicate handling dialog" caption="Restore dialog · choices attached to the affected item" sizes={twoColumnSize} />
          </div>
        </CaseSection>

        <CaseSection id="design-craft" label="Design craft">
          <CaseEditorial title="Keep errors attached to the cell that needs attention.">
            <p>When Salesforce rejects a restricted picklist value, Wave highlights the cell and records the failure in the save summary. A reviewer can see both where to edit and what happened to the batch.</p>
            <p>Keeping selection, edit and error states visually distinct matters when all three can appear in the same grid.</p>
          </CaseEditorial>
          <div className="wave-review-pair">
            <CaseMedia media={recordings.picklistValidation} caption="A restricted value is rejected after Save. The grid highlights the affected cells." sizes={twoColumnSize} />
            <CaseMedia media={assets.validationDetail} inspect="the marked picklist errors" sizes={twoColumnSize} />
          </div>
        </CaseSection>

        <CaseSection id="outcome" label="Outcome">
          <CaseEditorial title="A released workspace for enterprise CRM operations.">
            <p>Wave brings editing, review and configuration into a spreadsheet-like workflow on top of Salesforce. The documented customer deployments show its use in pipeline operations, forecasting and field operations.</p>
            <p>My work focused on the decisions teams need to make when publishing a grid, separating a personal copy or recovering a setup after a conflict.</p>
          </CaseEditorial>
        </CaseSection>

        <CaseSection id="showcase" label="Final showcase">
          <div className="wave-final-showcase">
            <CaseMedia media={assets.reviewDetail} inspect="the pending-change review" className="wave-system-wide" />
            <CaseMedia media={assets.relatedLists} inspect="related-list configuration" sizes={twoColumnSize} />
            <CaseMedia media={assets.filterBuilder} inspect="the filter panel" sizes={twoColumnSize} />
          </div>
          <CaseNavigation next={{ href: "/work/roxfit", name: "Roxfit" }} />
        </CaseSection>
      </main>
      <SiteFooter />
    </>
  );
}
