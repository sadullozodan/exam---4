import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout";
import { Suspense, lazy } from "react";
import Loader from "./loading/loading";

const Home = lazy(() => import("./Components/pages/Home/Home"));
const Ipoteca = lazy(() => import("./Components/pages/Ipoteca/Ipoteca"));
const Contacts = lazy(() => import("./Components/pages/Contact/Contact"));
const Novosti = lazy(() => import("./Components/pages/Companiya/Novosti/Novosti"));
const SmiOnas = lazy(() => import("./Components/pages/Companiya/SmiOnas/SmiOnas"));



const IzumrudniVillage = lazy(() => import("./Components/pages/NawiProekti/IzumrudniVillage/IzumrudniVillage"));
const Konstantinovka = lazy(() => import("./Components/pages/NawiProekti/Konstantinovka/Konstantinovka"));
const Usadi = lazy(() => import("./Components/pages/NawiProekti/Usadi/Usadi"));
const ZimnayaGorka = lazy(() => import("./Components/pages/NawiProekti/ZimnayaGorka/ZimnayaGorka"));


const OdnaEtag = lazy(() => import("./Components/pages/Doma/OdnaEtag/OdnaEtag"));
const DvuhEtag = lazy(() => import("./Components/pages/Doma/DvuhEtag/DvuhEtag"));
const Taunxaus = lazy(() => import("./Components/pages/Doma/Taunxaus/Taunxaus"));
const VseDoma = lazy(() => import("./Components/pages/Doma/VseDoma/VseDoma"));
const Team = lazy(() => import("./Components/pages/Companiya/Team/Team"));
const NotFound = lazy(() =>import("./NotFound/NotFound"))


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/Ipoteca",
        element: <Ipoteca />,
      },
      {
        path: "nawi-proekti",
        children: [
          { path: "izumrudni-village", element: <IzumrudniVillage /> },
          { path: "konstantinovka", element: <Konstantinovka /> },
          { path: "usadi", element: <Usadi /> },
          { path: "zimnaya-gorka", element: <ZimnayaGorka /> },
        ],
      },
      {
        path: "doma",
        children: [
          { path: "odna-etag", element: <OdnaEtag /> },
          { path: "dvuh-etag", element: <DvuhEtag /> },
          { path: "taunxaus", element: <Taunxaus /> },
          { path: "vse-doma", element: <VseDoma /> },
        ],
      },
      {
        path: "companiya",
        children: [
          { path: "team", element: <Team /> },
          { path: "news", element: <Novosti /> },
          { path: "media", element: <SmiOnas /> },
        ],
      },
      {
        path: "/contacts",
        element: (
          <Suspense fallback={<Loader />}>
            <Contacts />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);


export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}



