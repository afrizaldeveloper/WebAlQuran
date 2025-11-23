import { Box, Text } from "@chakra-ui/react";

export async function getStaticPaths() {
  // Generate 1–114 semua surah
  const paths = Array.from({ length: 114 }, (_, i) => ({
    params: { id: String(i + 1) },
  }));

  return {
    paths,
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  try {
    const res = await fetch(`https://api.quran.gading.dev/surah/${params.id}`);

    if (!res.ok) return { notFound: true };

    const json = await res.json();
    const surah = json.data;

    return {
      props: { surah },
      revalidate: 60, // ISR: update setiap 1 menit
    };
  } catch (error) {
    console.error("DETAIL ERROR:", error);
    return { notFound: true };
  }
}

export default function SurahPage({ surah }) {
  if (!surah)
    return <Box p="20px">Surah tidak ditemukan atau API error.</Box>;

  return (
    <Box p="20px">
      {/* Nama Surah */}
      <Text fontSize="2xl" fontWeight="bold">
        {surah.name.long}
      </Text>

      {/* Terjemahan */}
      <Text mt="5px" fontStyle="italic">
        {surah.translation.id}
      </Text>

      {/* Total Ayat */}
      <Text mt="10px">Total Ayat: {surah.numberOfVerses}</Text>

      <hr style={{ margin: "20px 0" }} />

      {/* Ayat */}
      {surah.verses.map((v) => (
        <Box key={v.number.inSurah} mb="25px">
          {/* Ayat Arab */}
          <Text fontSize="32px" dir="rtl">
            {v.text.arab}
          </Text>

          {/* Terjemahan */}
          <Text mt="10px">{v.translation.id}</Text>
        </Box>
      ))}
    </Box>
  );
}
