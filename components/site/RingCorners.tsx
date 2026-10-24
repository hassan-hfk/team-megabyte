/** The red corner / green corner stripes down the edges of a hero. */
export default function RingCorners() {
  return (
    <>
      <span aria-hidden="true" className="absolute inset-y-0 left-0 z-[1] w-1.5 bg-red md:w-2" />
      <span aria-hidden="true" className="absolute inset-y-0 right-0 z-[1] w-1.5 bg-green md:w-2" />
    </>
  );
}
