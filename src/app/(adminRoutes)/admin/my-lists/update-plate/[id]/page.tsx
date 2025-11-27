import AddUpdatePlate from "@/components/pages/admin-pages/my-lists/addupdate-plate/AddUpdatePlate";

const page = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
//   console.log(id);
  return (
    <div>
      <AddUpdatePlate mode="edit" plateId={id} />
    </div>
  );
};

export default page;
