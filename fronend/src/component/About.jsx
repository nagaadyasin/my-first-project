import miow from "../assets/Greycat.jpg";
const About = () => {
  return (
    <>
      <div
        id="About"
        className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-red-50 p-6"
      >
        <img
          src={miow}
          alt=""
          className="rounded-lg shadow-md w-[400px] h-[300px] object-cover mr-15 bg-gray-400 flex md:flex-row"
        />
        <div className="md:w-1/2 md:pl-10 mt-6 md-0">
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">
            Our Philosophy:{" "}
            <span className="text-gray-900">Simplicity, Serenity, Purrs. </span>
          </h1>
          <br />
          <p className="text-gray-700 leading-relaxed mb-4">
            We believe that true happiness is found in the little things: a warm
            sunbeam, a comfortable nap, and the quiet, unwavering companionship
            of a contented cat. This page reflects that ethos – less clutter,
            more moments of peace.
          </p>
          <br />
          <p className="text-gray-700 leading-relaxed">
            Our mission is to celebrate the minimalist charm of feline life and
            inspire a more tranquil existence.
          </p>
        </div>
      </div>
    </>
  );
};
export default About;
