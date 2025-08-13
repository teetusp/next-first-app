export default function page({ params }: { params: { teacherId: string } }) {
  const { teacherId } = params;

  return (
    <div>
      <h1>สวัสดี อาจารย์ รหัส : {teacherId}</h1>
      <br />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam nulla
        voluptate iusto officia suscipit, debitis quia
      </p>
    </div>
  );
}
