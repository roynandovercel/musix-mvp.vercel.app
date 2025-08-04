const dummySongs = [
  { title: 'Dream Chaser', artist: 'Royalty Free', duration: '2:30' },
  { title: 'Night Cruise', artist: 'Royalty Free', duration: '3:05' },
  { title: 'Summer Vibes', artist: 'Royalty Free', duration: '2:45' },
  { title: 'Chill Beats', artist: 'Royalty Free', duration: '4:00' },
  { title: 'City Lights', artist: 'Royalty Free', duration: '3:15' },
  { title: 'Morning Coffee', artist: 'Royalty Free', duration: '2:50' },
  { title: 'Ocean Breeze', artist: 'Royalty Free', duration: '3:20' },
  { title: 'Starlight', artist: 'Royalty Free', duration: '2:40' },
  { title: 'Inspiration', artist: 'Royalty Free', duration: '3:10' },
  { title: 'Golden Hour', artist: 'Royalty Free', duration: '3:30' },
];

export default function Playlist() {
  return (
    <div className="p-10">
      <h2 className="text-3xl font-bold mb-6">Playlist</h2>
      <ul className="space-y-4">
        {dummySongs.map((song, idx) => (
          <li key={idx} className="flex justify-between bg-gray-800 p-4 rounded">
            <span>{song.title} – {song.artist}</span>
            <span>{song.duration}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
