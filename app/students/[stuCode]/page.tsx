export default function page({ params }: { params: { stuCode: string } }) {
  const { stuCode } = params;

  return (
    <div>
      <h1>สวัสดี นักศึกษา รหัส : {stuCode}</h1>
      <br />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam nulla
        voluptate iusto officia suscipit, debitis quia
      </p>
    </div>
  );
}
