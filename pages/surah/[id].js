import { Box, Text } from "@chakra-ui/react";

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(`https://api.quran.gading.dev/surah/${params.id}`);

    if (!res.ok) {
      return { notFound: true };
    }

    const json = await res.json();

    return {
      props: { surah: json.data },
    };
  } catch (error) {
    console.error("DETAIL ERROR:", error);
    return { notFound: true };
  }
}

export default function SurahPage({ surah }) {
  if (!surah) return <Box p="20px">Surah tidak ditemukan.</Box>;

  return (
    <Box p="20px">
      <Text fontSize="2xl" fontWeight="bold">
        {surah.name.long}
      </Text>

      <Text mt="5px" fontStyle="italic">
        {surah.translation.id}
      </Text>

      <Text mt="10px">Total Ayat: {surah.numberOfVerses}</Text>

      <hr style={{ margin: "20px 0" }} />

      {surah.verses.map((v) => (
        <Box key={v.number.inSurah} mb="25px">
          <Text fontSize="32px" dir="rtl">
            {v.text.arab}
          </Text>
          <Text mt="10px">{v.translation.id}</Text>
        </Box>
      ))}
    </Box>
  );
}
