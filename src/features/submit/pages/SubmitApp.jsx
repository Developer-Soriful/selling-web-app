import SubmitForm from "../components/SubmitForm";
import Layout from "../../../components/layout/Layout";

const SubmitApp = () => {
  return (
    <Layout>
      <div className="max-w-xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-6">Submit Your App</h1>
        <SubmitForm />
      </div>
    </Layout>
  );
};

export default SubmitApp;
