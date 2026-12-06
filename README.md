# Marque Brands — React Website (Component-wise, Vanilla CSS)

React (Vite) version of "Marque Brands Business_Directory_and_Opportunities.html".
Every section is its own component with its own plain .css file. There are no inline styles and no CSS framework.

## Run locally
1. Install Node.js (version 18 or newer).
2. Open this folder in a terminal and run:
   npm install
   npm run dev
3. Open the link shown in the terminal (usually http://localhost:5173).

## Build for hosting
   npm run build
The ready-to-host website will be in the "dist" folder.

## Folder structure
src/
  main.jsx                 entry point (loads global.css)
  App.jsx                  page layout + shared state
  data.js                  25 services, sectors, policy texts
  utils/helpers.js         ROI profiles, storage, scroll, brief helpers
  styles/global.css        design tokens, reset, buttons, fields, chips, tiles
  components/
    WireframeBar.jsx/.css      Desktop / Mobile view switch
    Stage.css                  device frame + platform shell layout
    DeviceStatusBar.jsx        mobile status bar
    BrandMark.jsx              logo
    Header.jsx/.css            navbar + hamburger drawer
    Hero.jsx/.css              hero + KPI tiles
    SectionHeading.jsx         reusable section heading
    Ecosystem.jsx/.css         filters, search, brief bar, services grid
    ServiceCard.jsx/.css       single service card
    RoiModeler.jsx/.css        ROI controls + results
    RoiChart.jsx               Chart.js line chart
    Sectors.jsx/.css           sector selector + detail
    Testimonials.jsx           partner quotes
    Enquiry.jsx/.css           advisory section
    EnquiryForm.jsx            advisory form
    FabDock.jsx/.css           mobile quick-action dock
    Footer.jsx/.css            footer
    MobileInspector.jsx/.css   mobile UI spec panel
    Modal.jsx/.css             reusable modal shell
    ServiceModal.jsx           service blueprint popup
    EnquiryModal.jsx           enquiry popup
    PolicyModal.jsx            policy popup
    Toast.jsx/.css             notification toast
