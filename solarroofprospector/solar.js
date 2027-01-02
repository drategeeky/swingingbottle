(() => {
  // =========================================================================
  // Configuration
  // =========================================================================
  const DEFAULT_API_BASE = "https://solar-prospector-api.onrender.com";
  const urlParams = new URLSearchParams(window.location.search);
  const API_BASE = (urlParams.get("api") || DEFAULT_API_BASE).replace(/\/+$/, "");

  const MAX_ZONE_AREA_M2 = 1_000_000;
  const MIN_ZONE_AREA_M2 = 50;

  // Puy-de-Dôme (63) communes near Clermont-Ferrand with exact official boundaries (1-click full commune selection)
  const PRESETS = {
    // Ménétrol (63) — full commune (917.9 ha)
    menetrol: {
      center: [45.8633, 3.1336],
      polygon: [[45.869902, 3.156761], [45.868645, 3.157003], [45.863671, 3.157998], [45.86085, 3.158575], [45.860233, 3.158675], [45.85891, 3.158949], [45.858369, 3.159043], [45.858231, 3.158811], [45.858529, 3.157906], [45.858659, 3.157367], [45.858952, 3.156488], [45.856336, 3.155685], [45.855786, 3.155683], [45.854447, 3.155618], [45.850017, 3.155215], [45.849715, 3.15529], [45.849537, 3.154923], [45.849285, 3.154314], [45.849203, 3.154034], [45.849097, 3.153776], [45.849025, 3.15339], [45.84899, 3.153026], [45.848945, 3.152212], [45.84894, 3.151782], [45.84898, 3.150173], [45.848954, 3.149762], [45.848688, 3.146087], [45.848671, 3.14575], [45.848625, 3.145407], [45.848385, 3.144406], [45.848097, 3.143154], [45.848057, 3.142748], [45.848103, 3.142179], [45.848475, 3.140171], [45.84851, 3.139904], [45.848493, 3.139657], [45.848307, 3.138704], [45.848462, 3.138318], [45.848736, 3.137999], [45.84884, 3.137821], [45.848937, 3.137515], [45.84898, 3.137187], [45.848942, 3.136604], [45.849121, 3.136451], [45.849205, 3.136089], [45.849416, 3.135911], [45.849608, 3.134608], [45.849658, 3.133853], [45.849701, 3.133435], [45.849724, 3.133011], [45.849756, 3.132834], [45.849835, 3.132072], [45.849891, 3.131635], [45.84994, 3.131495], [45.849953, 3.1311], [45.850202, 3.129218], [45.850277, 3.128401], [45.850361, 3.126608], [45.850478, 3.124871], [45.850455, 3.124613], [45.850501, 3.124393], [45.850569, 3.12375], [45.850564, 3.122915], [45.850583, 3.122677], [45.850577, 3.121734], [45.850627, 3.121366], [45.850718, 3.121325], [45.850664, 3.12108], [45.85075, 3.120239], [45.850796, 3.119943], [45.85087, 3.119671], [45.85099, 3.118876], [45.851076, 3.11844], [45.851829, 3.116229], [45.852238, 3.115061], [45.852448, 3.114091], [45.852819, 3.114348], [45.852905, 3.114085], [45.854135, 3.113023], [45.854293, 3.112872], [45.854508, 3.112723], [45.855612, 3.111597], [45.857675, 3.110163], [45.858166, 3.109489], [45.860385, 3.108237], [45.860722, 3.108245], [45.860977, 3.108404], [45.861381, 3.108703], [45.861653, 3.108853], [45.861979, 3.109132], [45.862167, 3.109387], [45.862367, 3.109556], [45.862562, 3.109617], [45.862898, 3.109518], [45.863138, 3.109541], [45.863327, 3.109708], [45.863954, 3.109882], [45.864319, 3.110143], [45.864461, 3.109996], [45.864999, 3.109789], [45.865573, 3.1094], [45.865768, 3.109389], [45.866024, 3.109318], [45.866281, 3.109109], [45.866504, 3.109117], [45.866677, 3.108893], [45.866847, 3.10882], [45.867, 3.108653], [45.867487, 3.109391], [45.867542, 3.109559], [45.867624, 3.109581], [45.867841, 3.109513], [45.868082, 3.10939], [45.8686, 3.109455], [45.868827, 3.109547], [45.869257, 3.109913], [45.869274, 3.110045], [45.869433, 3.110179], [45.869802, 3.110621], [45.869891, 3.110806], [45.870132, 3.110882], [45.871869, 3.112467], [45.872106, 3.112655], [45.872437, 3.112978], [45.872349, 3.113516], [45.871837, 3.11414], [45.8712, 3.114787], [45.870913, 3.115174], [45.870186, 3.116288], [45.869916, 3.116754], [45.869176, 3.117882], [45.868939, 3.118292], [45.868908, 3.118586], [45.869297, 3.11851], [45.869655, 3.118416], [45.870472, 3.118164], [45.87084, 3.118032], [45.871662, 3.117689], [45.87236, 3.117363], [45.874618, 3.116292], [45.87506, 3.116298], [45.875212, 3.116277], [45.875741, 3.116315], [45.876135, 3.11637], [45.876666, 3.116385], [45.877253, 3.116366], [45.877981, 3.116396], [45.878399, 3.116438], [45.878631, 3.116512], [45.87861, 3.116598], [45.878236, 3.118874], [45.878179, 3.119087], [45.878044, 3.119346], [45.877875, 3.119538], [45.877063, 3.120315], [45.877941, 3.120629], [45.878148, 3.120727], [45.878047, 3.121232], [45.877753, 3.121768], [45.877645, 3.121924], [45.87725, 3.122683], [45.877163, 3.122922], [45.876901, 3.123332], [45.876539, 3.12383], [45.876304, 3.124123], [45.875983, 3.124594], [45.876052, 3.124688], [45.876404, 3.125037], [45.876232, 3.125281], [45.876136, 3.125513], [45.876013, 3.125914], [45.875966, 3.126145], [45.87653, 3.125888], [45.876643, 3.125872], [45.876349, 3.126557], [45.875882, 3.127479], [45.875665, 3.12794], [45.875485, 3.128705], [45.875372, 3.129142], [45.875209, 3.129634], [45.874977, 3.130036], [45.873866, 3.131554], [45.873704, 3.131849], [45.873523, 3.13238], [45.873345, 3.133115], [45.87326, 3.133958], [45.873142, 3.134618], [45.872849, 3.134809], [45.87259, 3.135208], [45.871873, 3.136121], [45.87115, 3.137016], [45.870559, 3.142897], [45.870504, 3.143269], [45.870543, 3.143634], [45.870477, 3.144125], [45.870253, 3.14649], [45.87017, 3.147084], [45.86994, 3.147036], [45.869842, 3.147083], [45.869798, 3.147604], [45.869767, 3.148256], [45.869641, 3.149676], [45.869559, 3.15077], [45.869517, 3.151103], [45.869764, 3.151116], [45.870132, 3.150863], [45.870427, 3.150718], [45.870125, 3.153885], [45.870744, 3.153975], [45.870663, 3.154439], [45.870445, 3.155308], [45.870287, 3.155793], [45.870014, 3.156521]],
    },
    // Lussat (63) — full commune (916.3 ha)
    lussat: {
      center: [45.836, 3.2312],
      polygon: [[45.850196, 3.210432], [45.850259, 3.210873], [45.850265, 3.211067], [45.850285, 3.213208], [45.850282, 3.213408], [45.850307, 3.215229], [45.850343, 3.216845], [45.850348, 3.217893], [45.850403, 3.218347], [45.850456, 3.219305], [45.850492, 3.221489], [45.850476, 3.222923], [45.850486, 3.223885], [45.85056, 3.225553], [45.850676, 3.227577], [45.850734, 3.229286], [45.850744, 3.229994], [45.850719, 3.230144], [45.850623, 3.230382], [45.850184, 3.231134], [45.850073, 3.231399], [45.850075, 3.231624], [45.849884, 3.23431], [45.849792, 3.235767], [45.849731, 3.236574], [45.849703, 3.237135], [45.849637, 3.238094], [45.849556, 3.239122], [45.849463, 3.240418], [45.850388, 3.240628], [45.850873, 3.241314], [45.851043, 3.241386], [45.851689, 3.241738], [45.853116, 3.242553], [45.853446, 3.242815], [45.85392, 3.243262], [45.854198, 3.243446], [45.855793, 3.244233], [45.855994, 3.244325], [45.85519, 3.244912], [45.854676, 3.245303], [45.854503, 3.2455], [45.854298, 3.245891], [45.853618, 3.246128], [45.853203, 3.246301], [45.852897, 3.246373], [45.852077, 3.246411], [45.85088, 3.246456], [45.849503, 3.246459], [45.849286, 3.246623], [45.849082, 3.247404], [45.848263, 3.250713], [45.847446, 3.253853], [45.847438, 3.257046], [45.847498, 3.25732], [45.846457, 3.257378], [45.846393, 3.257744], [45.846203, 3.257959], [45.84612, 3.258141], [45.844436, 3.258072], [45.844448, 3.259932], [45.844137, 3.260054], [45.843855, 3.260199], [45.843025, 3.260728], [45.842789, 3.260788], [45.842474, 3.260706], [45.84221, 3.260585], [45.841442, 3.260269], [45.841015, 3.260055], [45.840781, 3.259975], [45.84049, 3.259867], [45.840205, 3.259821], [45.839801, 3.25982], [45.839591, 3.259875], [45.839379, 3.259985], [45.838525, 3.260499], [45.838163, 3.260656], [45.837599, 3.260925], [45.837525, 3.261265], [45.837445, 3.26136], [45.8373, 3.260554], [45.836912, 3.258502], [45.836868, 3.258221], [45.836843, 3.257634], [45.836855, 3.257255], [45.83694, 3.25659], [45.837088, 3.255982], [45.837146, 3.255286], [45.837232, 3.254686], [45.837269, 3.253999], [45.837275, 3.253325], [45.837251, 3.252423], [45.837219, 3.250537], [45.83723, 3.249741], [45.837371, 3.248546], [45.837449, 3.247639], [45.837558, 3.246027], [45.83726, 3.243324], [45.837242, 3.241613], [45.837276, 3.241014], [45.837328, 3.240375], [45.837684, 3.237624], [45.837778, 3.236953], [45.837168, 3.236382], [45.835246, 3.233473], [45.832806, 3.22846], [45.829168, 3.22654], [45.828279, 3.224451], [45.827018, 3.2234], [45.826843, 3.223188], [45.826536, 3.222952], [45.826187, 3.222755], [45.826107, 3.2226], [45.826121, 3.222453], [45.825865, 3.222327], [45.824141, 3.220678], [45.822657, 3.22105], [45.820308, 3.221686], [45.819979, 3.221635], [45.819426, 3.22149], [45.818334, 3.221268], [45.816888, 3.220948], [45.816704, 3.220949], [45.816918, 3.220203], [45.816977, 3.219877], [45.816957, 3.218964], [45.816871, 3.216929], [45.816849, 3.216017], [45.81682, 3.215496], [45.81665, 3.214006], [45.816547, 3.213391], [45.816301, 3.212377], [45.816, 3.211301], [45.816641, 3.211565], [45.816935, 3.211631], [45.81719, 3.211609], [45.817698, 3.211499], [45.818771, 3.211197], [45.819427, 3.211035], [45.819591, 3.211019], [45.820141, 3.211076], [45.820548, 3.211038], [45.821272, 3.210779], [45.821651, 3.210661], [45.822373, 3.210569], [45.825938, 3.205945], [45.826407, 3.205443], [45.827127, 3.20372], [45.827452, 3.203256], [45.828789, 3.201186], [45.828812, 3.201061], [45.828895, 3.201052], [45.829961, 3.201141], [45.830259, 3.201203], [45.830988, 3.201381], [45.835764, 3.203772], [45.835924, 3.203826], [45.836541, 3.204118], [45.837297, 3.20452], [45.837568, 3.204642], [45.837987, 3.204877], [45.838124, 3.204984]],
    },
    // Malintrat (63) — full commune (826.9 ha)
    malintrat: {
      center: [45.8127, 3.1871],
      polygon: [[45.828812, 3.201061], [45.828789, 3.201186], [45.827452, 3.203256], [45.827127, 3.20372], [45.826407, 3.205443], [45.825938, 3.205945], [45.822373, 3.210569], [45.821651, 3.210661], [45.821272, 3.210779], [45.820548, 3.211038], [45.820141, 3.211076], [45.819591, 3.211019], [45.819427, 3.211035], [45.818771, 3.211197], [45.817698, 3.211499], [45.81719, 3.211609], [45.816935, 3.211631], [45.816641, 3.211565], [45.816, 3.211301], [45.814523, 3.211453], [45.814198, 3.211503], [45.812868, 3.211772], [45.812392, 3.211832], [45.810901, 3.211901], [45.810472, 3.211834], [45.810022, 3.211711], [45.809523, 3.211551], [45.809361, 3.211459], [45.809195, 3.211314], [45.808569, 3.210629], [45.808362, 3.210434], [45.807363, 3.209833], [45.806964, 3.209607], [45.805942, 3.208959], [45.805755, 3.208871], [45.804847, 3.208609], [45.804032, 3.208414], [45.803249, 3.208259], [45.802339, 3.207948], [45.802132, 3.207846], [45.799935, 3.206621], [45.799595, 3.206398], [45.799354, 3.206199], [45.798218, 3.205162], [45.798148, 3.20524], [45.798004, 3.205164], [45.797511, 3.205246], [45.797304, 3.205192], [45.797259, 3.205075], [45.797234, 3.204779], [45.797156, 3.204265], [45.796872, 3.203554], [45.796705, 3.202924], [45.796634, 3.202485], [45.796706, 3.200931], [45.796789, 3.200508], [45.796703, 3.200183], [45.796593, 3.197907], [45.796598, 3.197441], [45.796629, 3.196826], [45.796743, 3.195755], [45.796889, 3.193845], [45.796933, 3.193365], [45.797051, 3.192616], [45.797267, 3.191403], [45.797431, 3.190723], [45.797753, 3.189183], [45.797824, 3.188789], [45.797857, 3.188483], [45.797865, 3.188099], [45.79781, 3.18688], [45.799804, 3.18549], [45.805702, 3.17268], [45.805387, 3.172071], [45.805272, 3.171881], [45.805029, 3.17155], [45.80448, 3.170914], [45.80402, 3.17049], [45.804049, 3.170292], [45.803946, 3.169511], [45.803923, 3.169179], [45.803857, 3.167827], [45.803791, 3.167119], [45.803794, 3.166213], [45.803778, 3.165738], [45.803783, 3.16528], [45.803764, 3.1649], [45.803712, 3.164543], [45.803486, 3.163377], [45.806668, 3.163662], [45.806813, 3.163655], [45.806639, 3.162314], [45.806903, 3.162298], [45.807752, 3.162623], [45.808951, 3.16302], [45.80919, 3.163134], [45.810023, 3.163408], [45.81074, 3.16349], [45.811251, 3.163471], [45.813684, 3.163898], [45.813841, 3.163906], [45.813976, 3.165891], [45.814069, 3.16653], [45.814633, 3.169163], [45.81474, 3.16991], [45.814804, 3.17088], [45.817416, 3.171744], [45.817815, 3.176708], [45.81835, 3.177165], [45.818772, 3.178237], [45.819529, 3.181241], [45.819886, 3.182373], [45.820068, 3.18323], [45.820108, 3.184301], [45.820197, 3.185794], [45.820247, 3.186533], [45.820625, 3.18956], [45.821014, 3.190812], [45.821342, 3.19158], [45.821494, 3.192043], [45.821545, 3.193813], [45.822925, 3.195738], [45.823325, 3.19607], [45.824406, 3.19661], [45.825105, 3.198057], [45.825076, 3.198683], [45.825457, 3.198486], [45.825983, 3.198345], [45.826428, 3.198281], [45.82648, 3.198295], [45.826555, 3.198487], [45.826764, 3.198694], [45.826804, 3.198881], [45.826786, 3.19906], [45.827082, 3.199204], [45.827394, 3.19945], [45.827764, 3.19987], [45.828571, 3.200819]],
    },
    // Aulnat (63) — full commune (432.0 ha)
    aulnat: {
      center: [45.7924, 3.1726],
      polygon: [[45.79781, 3.18688], [45.797744, 3.185448], [45.79728, 3.184749], [45.797235, 3.184917], [45.796577, 3.184894], [45.796543, 3.184637], [45.795514, 3.184736], [45.79561, 3.183982], [45.793754, 3.18428], [45.792739, 3.184349], [45.792142, 3.184366], [45.79165, 3.184346], [45.791003, 3.184236], [45.788683, 3.184326], [45.788701, 3.18412], [45.788696, 3.183335], [45.788557, 3.182408], [45.788382, 3.181596], [45.788284, 3.18126], [45.78801, 3.180561], [45.787734, 3.180057], [45.787457, 3.179692], [45.787252, 3.179305], [45.787066, 3.178774], [45.786915, 3.178399], [45.786657, 3.177675], [45.786098, 3.176498], [45.785848, 3.176096], [45.785688, 3.175528], [45.785325, 3.174496], [45.785255, 3.174327], [45.785014, 3.173873], [45.784943, 3.173693], [45.784713, 3.173397], [45.784614, 3.173326], [45.783975, 3.173172], [45.783738, 3.173059], [45.783258, 3.172564], [45.782638, 3.171968], [45.781365, 3.170816], [45.781178, 3.170627], [45.78096, 3.170334], [45.780716, 3.169919], [45.780673, 3.16974], [45.780583, 3.169597], [45.780478, 3.169313], [45.780326, 3.169054], [45.780139, 3.168833], [45.780013, 3.168613], [45.779782, 3.168032], [45.77964, 3.167734], [45.779542, 3.167604], [45.779239, 3.16711], [45.779015, 3.166775], [45.778855, 3.16645], [45.778732, 3.166088], [45.778444, 3.16597], [45.778192, 3.165952], [45.778067, 3.165886], [45.778041, 3.165693], [45.778079, 3.165283], [45.777985, 3.165141], [45.778001, 3.164858], [45.778219, 3.162301], [45.778895, 3.162387], [45.781572, 3.162011], [45.781738, 3.161981], [45.781955, 3.161886], [45.782272, 3.161698], [45.782466, 3.161511], [45.782692, 3.16136], [45.782798, 3.161057], [45.78297, 3.160808], [45.783378, 3.160067], [45.783776, 3.159531], [45.784128, 3.159293], [45.784318, 3.159242], [45.786688, 3.158554], [45.787245, 3.158419], [45.787876, 3.158363], [45.788209, 3.158366], [45.788496, 3.158435], [45.788999, 3.158622], [45.790651, 3.159299], [45.790858, 3.159366], [45.791881, 3.159623], [45.792378, 3.159632], [45.792547, 3.159562], [45.793522, 3.159593], [45.793642, 3.159573], [45.793989, 3.159325], [45.79453, 3.159248], [45.794705, 3.159267], [45.796916, 3.159953], [45.797136, 3.160055], [45.797273, 3.160196], [45.797466, 3.160565], [45.797866, 3.160374], [45.798, 3.160891], [45.798172, 3.161237], [45.798403, 3.161523], [45.798681, 3.161728], [45.798997, 3.16182], [45.799601, 3.161916], [45.800305, 3.162066], [45.800653, 3.162048], [45.800988, 3.161955], [45.801555, 3.161823], [45.8018, 3.161892], [45.801872, 3.16195], [45.801973, 3.161785], [45.802108, 3.161653], [45.802701, 3.161502], [45.803083, 3.161356], [45.803218, 3.161264], [45.803283, 3.161424], [45.804011, 3.161594], [45.805798, 3.162045], [45.806639, 3.162314], [45.806813, 3.163655], [45.806668, 3.163662], [45.803486, 3.163377], [45.803712, 3.164543], [45.803764, 3.1649], [45.803783, 3.16528], [45.803778, 3.165738], [45.803794, 3.166213], [45.803791, 3.167119], [45.803857, 3.167827], [45.803923, 3.169179], [45.803946, 3.169511], [45.804049, 3.170292], [45.80402, 3.17049], [45.80448, 3.170914], [45.805029, 3.17155], [45.805272, 3.171881], [45.805387, 3.172071], [45.805702, 3.17268], [45.799804, 3.18549]],
    },
  };

  // =========================================================================
  // Translations (EN / FR) synced with swingingbottle.com's `sb-lang`
  // =========================================================================
  const I18N = {
    en: {
      navFounder: "Founder",
      navContact: "Contact",
      navRequestDemo: "Request a demo",
      navBookMeeting: "Book a meeting",
      appTitle: "Solar Roof Prospector",
      appSubtitle:
        "Draw a zone anywhere in France to identify high-potential rooftops, estimate annual solar production, and prioritize your best commercial and residential prospects.",
      searchLabel: "Search a French address or city",
      searchPlaceholder: "e.g. Clermont-Ferrand, Aubière, Riom…",
      quickZones: "Quick demo zones:",
      zoneLabel: "1. Target Zone",
      selectZone: "Draw Polygon",
      undoPoint: "Undo",
      cancelDraw: "Cancel (Esc)",
      selectHint: "Click to place points; click the 1st point to close loop",
      closeLoopHint: "Click the highlighted 1st point to finish polygon",
      advancedOptions: "Solar Parameters",
      optEfficiency: "Panel efficiency (η)",
      optMinArea: "Min roof area",
      analyzeBtn: "Analyze Solar Potential",
      analyzingBtn: "Analyzing…",
      resultsHeading: "2. Prospection Results",
      kpiYield: "Annual Yield",
      kpiNetArea: "Net Usable Area",
      kpiRoofs: "Roof Planes",
      kpiCo2: "CO₂ Avoided",
      filterMinScore: "Min score:",
      mapOrtho: "Satellite",
      mapPlan: "Map",
      mapCadastre: "Cadastre",
      legendTitle: "Solar Score (/100)",
      mapHint: "Click Draw Polygon, place points on the map, and click the first point to close the loop.",
      stageQueued: "Queued",
      stageStarting: "Starting analysis",
      stageAcquisition: "Loading aerial imagery",
      stageGeometry3d: "3D roof & shading analysis",
      stageSegmentation: "Detecting rooftops & obstacles",
      stageScoring: "Estimating solar yield",
      stageCompleted: "Completed",
      noRoofs: "No roof planes match the current score filter.",
      zoneTooLarge:
        "Selected zone is too large ({area}). Please choose a smaller selection zone (max 1 km² / 100 ha) for a quicker response.",
      zoneTooSmall: "Zone is too small (minimum 50 m²).",
      roofPlane: "Roof Plane",
      grossArea: "Gross Area",
      obstacles: "Obstacles",
      netArea: "Net Usable",
      tilt: "Tilt",
      azimuth: "Azimuth",
      shading: "Unshaded",
      irradiance: "Irradiance",
      estYield: "Est. Yield",
    },
    fr: {
      navFounder: "Fondateur",
      navContact: "Contact",
      navRequestDemo: "Demander une démo",
      navBookMeeting: "Prendre un RDV",
      appTitle: "Solar Roof Prospector",
      appSubtitle:
        "Tracez une zone partout en France pour identifier les toitures les plus prometteuses, estimer leur production solaire annuelle et prioriser vos meilleurs prospects commerciaux et résidentiels.",
      searchLabel: "Rechercher une adresse ou une ville en France",
      searchPlaceholder: "ex. Clermont-Ferrand, Aubière, Riom…",
      quickZones: "Zones de démo rapides :",
      zoneLabel: "1. Zone cible",
      selectZone: "Tracer un polygone",
      undoPoint: "Annuler pt",
      cancelDraw: "Annuler (Échap)",
      selectHint: "Cliquez pour placer les points ; cliquez sur le 1er point pour fermer",
      closeLoopHint: "Cliquez sur le 1er point pour terminer le polygone",
      advancedOptions: "Paramètres solaires",
      optEfficiency: "Rendement panneau (η)",
      optMinArea: "Surface toit min.",
      analyzeBtn: "Analyser le Potentiel Solaire",
      analyzingBtn: "Analyse en cours…",
      resultsHeading: "2. Résultats de Prospection",
      kpiYield: "Production Annuelle",
      kpiNetArea: "Surface Nette Utile",
      kpiRoofs: "Pans de Toits",
      kpiCo2: "CO₂ Évité",
      filterMinScore: "Score min. :",
      mapOrtho: "Satellite",
      mapPlan: "Plan",
      mapCadastre: "Cadastre",
      legendTitle: "Score Solaire (/100)",
      mapHint: "Cliquez sur Tracer un polygone, placez vos points, puis cliquez sur le 1er point pour fermer la boucle.",
      stageQueued: "En file d'attente",
      stageStarting: "Démarrage de l'analyse",
      stageAcquisition: "Chargement imagerie aérienne",
      stageGeometry3d: "Analyse 3D & ombrage",
      stageSegmentation: "Détection toitures & obstacles",
      stageScoring: "Estimation production solaire",
      stageCompleted: "Terminé",
      noRoofs: "Aucun pan de toit ne correspond au filtre de score.",
      zoneTooLarge:
        "La zone sélectionnée est trop grande ({area}). Veuillez choisir une zone de sélection plus petite (max 1 km² / 100 ha) pour une réponse plus rapide.",
      zoneTooSmall: "La zone est trop petite (minimum 50 m²).",
      roofPlane: "Pan de Toit",
      grossArea: "Surface Brute",
      obstacles: "Obstacles",
      netArea: "Surface Nette",
      tilt: "Pente",
      azimuth: "Azimut",
      shading: "Ensoleillement",
      irradiance: "Irradiation",
      estYield: "Prod. estimée",
    },
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("sb-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}
    return navigator.language && navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
  })();

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "fr" ? "fr" : "en";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem("sb-lang", currentLang);
    } catch (_) {}

    document.querySelectorAll("[data-sp-i18n]").forEach((el) => {
      const key = el.getAttribute("data-sp-i18n");
      if (key && I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
    document.querySelectorAll("[data-sp-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-sp-placeholder");
      if (key && I18N[currentLang][key]) el.setAttribute("placeholder", I18N[currentLang][key]);
    });

    // Update lang dropdown UI
    const langFlag = document.getElementById("langFlag");
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-option") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
      if (active && langFlag) {
        const flagSvg = btn.querySelector(".lang-switch__flag");
        if (flagSvg) langFlag.innerHTML = flagSvg.innerHTML;
      }
    });

    if (lastResult) renderResults(lastResult);
  }

  // Header nav & language dropdown interactions
  const langSwitch = document.getElementById("langSwitch");
  const langBtn = document.getElementById("langBtn");
  if (langBtn && langSwitch) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langSwitch.classList.toggle("is-open");
      langBtn.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-option"));
        langSwitch.classList.remove("is-open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", () => {
      langSwitch.classList.remove("is-open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // =========================================================================
  // Leaflet Map Setup (IGN Géoplateforme WMTS + OSM + Cadastre)
  // =========================================================================
  const map = L.map("map", {
    center: [45.7772, 3.0870],
    zoom: 13,
    maxZoom: 20,
    minZoom: 6,
    zoomControl: true,
  });

  const basemaps = {
    ortho: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image/jpeg" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — BD ORTHO",
      }
    ),
    plan: L.tileLayer(
      "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
        "&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&FORMAT=image/png" +
        "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
      {
        maxZoom: 20,
        maxNativeZoom: 19,
        attribution: "&copy; IGN Géoplateforme — Plan IGN v2",
      }
    ),
    osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 20,
      maxNativeZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }),
  };

  const cadastreLayer = L.tileLayer(
    "https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0" +
      "&LAYER=CADASTRALPARCELS.PARCELLAIRE_EXPRESS&STYLE=PCI%20vecteur&FORMAT=image/png" +
      "&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",
    {
      maxZoom: 20,
      maxNativeZoom: 19,
      opacity: 0.72,
      attribution: "&copy; IGN Cadastre",
    }
  );

  let activeBasemapKey = "ortho";
  basemaps.ortho.addTo(map);

  document.querySelectorAll("[data-basemap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-basemap");
      if (!basemaps[key] || key === activeBasemapKey) return;
      map.removeLayer(basemaps[activeBasemapKey]);
      basemaps[key].addTo(map);
      if (document.getElementById("cadastreToggle").checked) {
        cadastreLayer.bringToFront();
      }
      activeBasemapKey = key;
      document.querySelectorAll("[data-basemap]").forEach((b) =>
        b.classList.toggle("is-active", b === btn)
      );
    });
  });

  document.getElementById("cadastreToggle").addEventListener("change", (e) => {
    if (e.target.checked) {
      cadastreLayer.addTo(map);
      cadastreLayer.bringToFront();
    } else {
      map.removeLayer(cadastreLayer);
    }
  });

  // Drawing layer & results layer
  const drawnItems = new L.FeatureGroup().addTo(map);
  const roofsLayer = L.geoJSON(null, {
    style: styleRoofFeature,
    onEachFeature: bindRoofInteractions,
  }).addTo(map);

  const drawStyle = {
    color: "#ebb41c",
    weight: 3,
    fillColor: "#ebb41c",
    fillOpacity: 0.14,
    dashArray: "6 5",
  };

  let currentPolygonGeoJSON = null;
  let currentZoneAreaM2 = 0;
  let lastResult = null;
  let roofLayerById = new Map();
  let selectedRoofId = null;
  let isRunning = false;

  // Geodesic polygon area approximation in m² (Shoelace on local equirectangular projection)
  function computePolygonAreaM2(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    const R = 6378137;
    const meanLat =
      latlngs.reduce((acc, p) => acc + p.lat, 0) / latlngs.length;
    const cosLat = Math.cos((meanLat * Math.PI) / 180);
    let area = 0;
    for (let i = 0; i < latlngs.length; i++) {
      const p1 = latlngs[i];
      const p2 = latlngs[(i + 1) % latlngs.length];
      const x1 = ((p1.lng * Math.PI) / 180) * R * cosLat;
      const y1 = ((p1.lat * Math.PI) / 180) * R;
      const x2 = ((p2.lng * Math.PI) / 180) * R * cosLat;
      const y2 = ((p2.lat * Math.PI) / 180) * R;
      area += x1 * y2 - x2 * y1;
    }
    return Math.abs(area) / 2;
  }

  function computeLayerAreaM2(layer) {
    const latlngs = layer.getLatLngs();
    if (!Array.isArray(latlngs) || !latlngs.length) return 0;
    // Polygon: [outerRing, ...holes]; MultiPolygon: [[outerRing, ...holes], ...]
    if (Array.isArray(latlngs[0]) && latlngs[0].length && Array.isArray(latlngs[0][0])) {
      return latlngs.reduce((sum, polyRings) => sum + computePolygonAreaM2(polyRings[0] || []), 0);
    }
    return computePolygonAreaM2(Array.isArray(latlngs[0]) ? latlngs[0] : latlngs);
  }

  function formatArea(m2) {
    if (m2 >= 1_000_000) return `${(m2 / 1_000_000).toFixed(2)} km²`;
    if (m2 >= 10_000) return `${(m2 / 10_000).toFixed(2)} ha`;
    return `${Math.round(m2).toLocaleString()} m²`;
  }

  function setZoneLayer(layer) {
    drawnItems.clearLayers();
    drawnItems.addLayer(layer);
    currentZoneAreaM2 = computeLayerAreaM2(layer);
    currentPolygonGeoJSON = layer.toGeoJSON().geometry;

    const badge = document.getElementById("zoneAreaBadge");
    document.getElementById("zoneAreaWrap").hidden = false;
    badge.textContent = formatArea(currentZoneAreaM2);
    const tooSmall = currentZoneAreaM2 < MIN_ZONE_AREA_M2;
    const tooLarge = currentZoneAreaM2 > MAX_ZONE_AREA_M2;
    badge.classList.toggle("sp-area-badge--warn", tooSmall || tooLarge);

    document.getElementById("analyzeBtn").disabled = tooSmall || isRunning;
    document.getElementById("mapHint").hidden = true;

    hideError();
    if (tooSmall) {
      showError(t("zoneTooSmall"));
    }
  }

  function clearZone() {
    drawnItems.clearLayers();
    roofsLayer.clearLayers();
    roofLayerById.clear();
    currentPolygonGeoJSON = null;
    currentZoneAreaM2 = 0;
    lastResult = null;
    selectedRoofId = null;

    document.getElementById("zoneAreaWrap").hidden = true;
    document.getElementById("analyzeBtn").disabled = true;
    document.getElementById("resultsSection").hidden = true;
    document.getElementById("progressCard").hidden = true;
    document.getElementById("mapHint").hidden = false;
    hideError();
  }

  const drawBanner = document.getElementById("drawBanner");
  const drawBannerText = document.getElementById("drawBannerText");
  const drawLiveDims = document.getElementById("drawLiveDims");
  const undoDrawBtn = document.getElementById("undoDrawBtn");
  const mapContainer = map.getContainer();

  const CLOSE_LOOP_PX = 16;
  let polyDrawState = null; // { points, group, polyline, rubberLine, previewPoly, markers, hoverClose }

  function styleFirstMarker(marker, canClose, isHovering) {
    if (!marker) return;
    if (canClose && isHovering) {
      marker.setRadius(9);
      marker.setStyle({
        color: "#ffffff",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 1,
      });
    } else if (canClose) {
      marker.setRadius(7);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2.5,
        fillColor: "#16a34a",
        fillOpacity: 0.95,
      });
    } else {
      marker.setRadius(6);
      marker.setStyle({
        color: "#1f1d1e",
        weight: 2,
        fillColor: "#ebb41c",
        fillOpacity: 1,
      });
    }
  }

  function isNearFirstPoint(latlng) {
    if (!polyDrawState || polyDrawState.points.length < 3) return false;
    const p0 = map.latLngToContainerPoint(polyDrawState.points[0]);
    const pCurr = map.latLngToContainerPoint(latlng);
    return p0.distanceTo(pCurr) <= CLOSE_LOOP_PX;
  }

  function updatePolyPreview(cursorLatLng) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;
    const canClose = pts.length >= 3;
    const nearFirst = Boolean(cursorLatLng && isNearFirstPoint(cursorLatLng));
    polyDrawState.hoverClose = nearFirst;

    polyDrawState.polyline.setLatLngs(pts);

    if (pts.length > 0 && cursorLatLng) {
      const target = nearFirst ? pts[0] : cursorLatLng;
      polyDrawState.rubberLine.setLatLngs([pts[pts.length - 1], target]);
    } else {
      polyDrawState.rubberLine.setLatLngs([]);
    }

    if (canClose) {
      const previewRing = cursorLatLng && !nearFirst ? [...pts, cursorLatLng] : pts;
      polyDrawState.previewPoly.setLatLngs(previewRing);
      const areaM2 = computePolygonAreaM2(previewRing);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pts · ${formatArea(areaM2)}`;
      drawLiveDims.classList.toggle("is-warn", areaM2 > MAX_ZONE_AREA_M2);
    } else if (pts.length > 0) {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = false;
      drawLiveDims.textContent = `${pts.length} pt${pts.length > 1 ? "s" : ""}`;
      drawLiveDims.classList.remove("is-warn");
    } else {
      polyDrawState.previewPoly.setLatLngs([]);
      drawLiveDims.hidden = true;
    }

    if (undoDrawBtn) undoDrawBtn.hidden = pts.length === 0;
    drawBannerText.textContent = nearFirst ? t("closeLoopHint") : t("selectHint");
    styleFirstMarker(polyDrawState.markers[0], canClose, nearFirst);
  }

  function finishPolyDraw() {
    if (!polyDrawState || polyDrawState.points.length < 3) return;
    const finalPts = polyDrawState.points.slice();
    stopActiveDraw();
    const finalPoly = L.polygon(finalPts, drawStyle);
    setZoneLayer(finalPoly);
  }

  function undoLastPoint() {
    if (!polyDrawState || !polyDrawState.points.length) return;
    polyDrawState.points.pop();
    const removed = polyDrawState.markers.pop();
    if (removed) polyDrawState.group.removeLayer(removed);
    updatePolyPreview(polyDrawState.lastCursor || null);
  }

  function onPolyMapClick(e) {
    if (!polyDrawState) return;
    const pts = polyDrawState.points;

    // Close loop when clicking the first point once >= 3 points exist
    if (pts.length >= 3 && isNearFirstPoint(e.latlng)) {
      finishPolyDraw();
      return;
    }

    // Ignore accidental duplicate micro-click on the previous vertex
    if (pts.length > 0) {
      const prevPt = map.latLngToContainerPoint(pts[pts.length - 1]);
      const currPt = map.latLngToContainerPoint(e.latlng);
      if (prevPt.distanceTo(currPt) < 4) return;
    }

    pts.push(e.latlng);
    const isFirst = pts.length === 1;
    const marker = L.circleMarker(e.latlng, {
      radius: isFirst ? 6 : 5,
      color: "#1f1d1e",
      weight: 2,
      fillColor: "#ebb41c",
      fillOpacity: 1,
      interactive: isFirst,
    }).addTo(polyDrawState.group);

    if (isFirst) {
      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        if (polyDrawState && polyDrawState.points.length >= 3) {
          finishPolyDraw();
        }
      });
    }

    polyDrawState.markers.push(marker);
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function onPolyMouseMove(e) {
    if (!polyDrawState) return;
    polyDrawState.lastCursor = e.latlng;
    updatePolyPreview(e.latlng);
  }

  function startPolyDraw() {
    const alreadyActive = Boolean(polyDrawState);
    stopActiveDraw();
    if (alreadyActive) return;

    const group = L.layerGroup().addTo(map);
    const previewPoly = L.polygon([], {
      color: "transparent",
      weight: 0,
      fillColor: "#ebb41c",
      fillOpacity: 0.16,
      interactive: false,
    }).addTo(group);
    const polyline = L.polyline([], {
      color: "#ebb41c",
      weight: 3,
      interactive: false,
    }).addTo(group);
    const rubberLine = L.polyline([], {
      color: "#ebb41c",
      weight: 2.5,
      dashArray: "6 5",
      interactive: false,
    }).addTo(group);

    polyDrawState = {
      points: [],
      group,
      polyline,
      rubberLine,
      previewPoly,
      markers: [],
      hoverClose: false,
      lastCursor: null,
    };

    map.doubleClickZoom.disable();
    mapContainer.classList.add("is-drawing");

    map.on("click", onPolyMapClick);
    map.on("mousemove", onPolyMouseMove);

    document.getElementById("selectZoneBtn").classList.add("is-active");
    drawBannerText.textContent = t("selectHint");
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    drawBanner.hidden = false;
    document.getElementById("mapHint").hidden = true;
  }

  function stopActiveDraw() {
    if (polyDrawState) {
      map.removeLayer(polyDrawState.group);
      map.off("click", onPolyMapClick);
      map.off("mousemove", onPolyMouseMove);
      map.doubleClickZoom.enable();
      mapContainer.classList.remove("is-drawing");
      polyDrawState = null;
    }
    drawBanner.hidden = true;
    drawLiveDims.hidden = true;
    if (undoDrawBtn) undoDrawBtn.hidden = true;
    document.getElementById("selectZoneBtn").classList.remove("is-active");
  }

  document.getElementById("selectZoneBtn").addEventListener("click", () => {
    startPolyDraw();
  });

  if (undoDrawBtn) {
    undoDrawBtn.addEventListener("click", undoLastPoint);
  }
  document.getElementById("cancelDrawBtn").addEventListener("click", stopActiveDraw);
  document.addEventListener("keydown", (e) => {
    if (!polyDrawState) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "Escape") {
      stopActiveDraw();
    } else if (e.key === "Backspace") {
      e.preventDefault();
      undoLastPoint();
    } else if (e.key === "Enter" && polyDrawState.points.length >= 3) {
      e.preventDefault();
      finishPolyDraw();
    }
  });

  document.getElementById("clearZoneBtn").addEventListener("click", () => {
    stopActiveDraw();
    clearZone();
  });

  // Preset demo communes (selects the entire official commune boundary polygon)
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.getAttribute("data-preset")];
      if (!p) return;
      stopActiveDraw();
      const poly = L.polygon(p.polygon, drawStyle);
      setZoneLayer(poly);
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 18, animate: true });
    });
  });

  // =========================================================================
  // Address Search (Official French API Adresse — free, no API key)
  // =========================================================================
  const addressInput = document.getElementById("addressInput");
  const searchResults = document.getElementById("searchResults");
  let searchTimer = null;

  async function highlightCommuneContour(citycode, fallbackLatLng, fallbackZoom) {
    try {
      const resp = await fetch(
        `https://geo.api.gouv.fr/communes/${encodeURIComponent(citycode)}?fields=nom,contour&format=json`
      );
      if (!resp.ok) throw new Error("Commune contour unavailable");
      const data = await resp.json();
      const contour = data && data.contour;
      if (!contour || !contour.coordinates) throw new Error("Empty contour");

      let latlngs;
      if (contour.type === "Polygon") {
        latlngs = contour.coordinates[0].map(([lon, lat]) => [lat, lon]);
      } else if (contour.type === "MultiPolygon") {
        latlngs = contour.coordinates.map((poly) => poly[0].map(([lon, lat]) => [lat, lon]));
      } else {
        throw new Error("Unsupported geometry");
      }

      stopActiveDraw();
      const poly = L.polygon(latlngs, drawStyle);
      setZoneLayer(poly);
      map.fitBounds(poly.getBounds(), { padding: [32, 32], maxZoom: 17, animate: true });
    } catch (_) {
      map.flyTo(fallbackLatLng, fallbackZoom, { duration: 0.8 });
    }
  }

  async function searchAddress(query) {
    const q = query.trim();
    if (q.length < 3) {
      searchResults.hidden = true;
      return;
    }
    try {
      const resp = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5`
      );
      if (!resp.ok) return;
      const data = await resp.json();
      const feats = data.features || [];
      if (!feats.length) {
        searchResults.hidden = true;
        return;
      }
      searchResults.innerHTML = "";
      feats.forEach((f) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${escapeHtml(f.properties.label)}</strong><small>${escapeHtml(
          f.properties.context || ""
        )}</small>`;
        li.addEventListener("click", () => {
          const [lon, lat] = f.geometry.coordinates;
          addressInput.value = f.properties.label;
          searchResults.hidden = true;
          if (f.properties.type === "municipality" && f.properties.citycode) {
            highlightCommuneContour(f.properties.citycode, [lat, lon], 14);
          } else {
            map.flyTo([lat, lon], 18, { duration: 0.8 });
          }
        });
        searchResults.appendChild(li);
      });
      searchResults.hidden = false;
    } catch (_) {
      searchResults.hidden = true;
    }
  }

  addressInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => searchAddress(addressInput.value), 260);
  });

  document.getElementById("searchBtn").addEventListener("click", () => {
    searchAddress(addressInput.value);
  });

  addressInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchAddress(addressInput.value);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".sp-search-wrap")) {
      searchResults.hidden = true;
    }
  });

  // =========================================================================
  // Modal Backend API Client
  // =========================================================================
  function showError(msg) {
    const el = document.getElementById("errorBanner");
    el.textContent = msg;
    el.hidden = false;
  }

  function hideError() {
    const el = document.getElementById("errorBanner");
    el.hidden = true;
    el.textContent = "";
  }

  function stageLabel(stage) {
    const mapStages = {
      queued: "stageQueued",
      starting: "stageStarting",
      acquisition: "stageAcquisition",
      geometry_3d: "stageGeometry3d",
      segmentation: "stageSegmentation",
      scoring: "stageScoring",
      completed: "stageCompleted",
    };
    return t(mapStages[stage] || "stageStarting");
  }

  function updateProgress(stage, pct, msg) {
    const card = document.getElementById("progressCard");
    card.hidden = false;
    document.getElementById("progressStage").textContent = stageLabel(stage);
    document.getElementById("progressPct").textContent = `${pct}%`;
    document.getElementById("progressFill").style.width = `${Math.max(4, pct)}%`;
    document.getElementById("progressMsg").textContent = msg || "";
  }

  async function runAnalysis() {
    if (!currentPolygonGeoJSON || isRunning) return;
    if (currentZoneAreaM2 < MIN_ZONE_AREA_M2) {
      showError(t("zoneTooSmall"));
      return;
    }
    if (currentZoneAreaM2 > MAX_ZONE_AREA_M2) {
      showError(t("zoneTooLarge").replace("{area}", formatArea(currentZoneAreaM2)));
      return;
    }
    isRunning = true;
    hideError();

    const btn = document.getElementById("analyzeBtn");
    const btnLabel = document.getElementById("analyzeBtnLabel");
    btn.disabled = true;
    btnLabel.textContent = t("analyzingBtn");

    const efficiencyPct = parseFloat(document.getElementById("efficiencyInput").value) || 20;
    const minArea = parseFloat(document.getElementById("minAreaInput").value) || 8;

    try {
      updateProgress("queued", 3, "Submitting polygon to Modal serverless GPU…");
      const postResp = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          polygon: currentPolygonGeoJSON,
          options: {
            panel_efficiency: Math.max(0.1, Math.min(0.3, efficiencyPct / 100)),
            min_roof_area_m2: Math.max(2, Math.min(200, minArea)),
          },
        }),
      });

      if (!postResp.ok) {
        const errBody = await postResp.json().catch(() => ({}));
        throw new Error(errBody.detail || `HTTP ${postResp.status}`);
      }

      const { job_id } = await postResp.json();

      // Poll job status until completed or failed
      const startedAt = Date.now();
      while (true) {
        await new Promise((r) => setTimeout(r, 1200));
        const pollResp = await fetch(`${API_BASE}/api/v1/jobs/${encodeURIComponent(job_id)}`);
        if (!pollResp.ok) {
          throw new Error(`Polling error (HTTP ${pollResp.status})`);
        }
        const job = await pollResp.json();
        updateProgress(job.stage || job.status, job.progress || 10, job.message || "");

        if (job.status === "completed" && job.result) {
          lastResult = job.result;
          renderResults(job.result);
          break;
        }
        if (job.status === "failed") {
          throw new Error(job.error || "Analysis failed on GPU worker.");
        }
        if (Date.now() - startedAt > 240_000) {
          throw new Error("Analysis timed out after 4 minutes.");
        }
      }
    } catch (err) {
      showError(err.message || String(err));
      document.getElementById("progressCard").hidden = true;
    } finally {
      isRunning = false;
      btn.disabled = !currentPolygonGeoJSON || currentZoneAreaM2 < MIN_ZONE_AREA_M2;
      btnLabel.textContent = t("analyzeBtn");
    }
  }

  document.getElementById("analyzeBtn").addEventListener("click", runAnalysis);

  // =========================================================================
  // Score Visualization, Map Rendering & Export
  // =========================================================================
  function scoreColor(score) {
    if (score >= 80) return "#16a34a";
    if (score >= 65) return "#84cc16";
    if (score >= 45) return "#ebb41c";
    return "#ef4444";
  }

  function compassLabel(deg) {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(((deg % 360) / 45)) % 8];
  }

  function styleRoofFeature(feature) {
    const score = feature.properties.potential_score || 0;
    const isSel = feature.properties.roof_id === selectedRoofId;
    const color = scoreColor(score);
    return {
      color: isSel ? "#111111" : color,
      weight: isSel ? 3.5 : 2,
      fillColor: color,
      fillOpacity: isSel ? 0.72 : 0.48,
    };
  }

  function buildPopupHtml(p) {
    const color = scoreColor(p.potential_score);
    return `
      <div class="sp-popup">
        <div class="sp-popup__header">
          <span class="sp-popup__title">${escapeHtml(p.building_usage || t("roofPlane"))}</span>
          <span class="sp-score-badge" style="background:${color}">${p.potential_score}/100</span>
        </div>
        <div class="sp-popup__grid">
          <div><span>${t("estYield")}</span><strong>${p.estimated_kwh_year.toLocaleString()} kWh/yr</strong></div>
          <div><span>Peak Power</span><strong>${p.peak_power_kwp} kWp</strong></div>
          <div><span>${t("netArea")}</span><strong>${p.surface_nette_m2} m²</strong></div>
          <div><span>${t("grossArea")} / ${t("obstacles")}</span><strong>${p.surface_brute_m2} / -${p.surface_obstacles_m2} m²</strong></div>
          <div><span>${t("tilt")} / ${t("azimuth")}</span><strong>${p.tilt_deg}° / ${Math.round(p.azimuth_deg)}° ${compassLabel(p.azimuth_deg)}</strong></div>
          <div><span>${t("shading")}</span><strong>${Math.round(p.shading_factor * 100)}%</strong></div>
        </div>
      </div>
    `;
  }

  function bindRoofInteractions(feature, layer) {
    const id = feature.properties.roof_id;
    roofLayerById.set(id, layer);
    layer.bindPopup(buildPopupHtml(feature.properties), { maxWidth: 280 });
    layer.on("click", () => selectRoof(id, false));
  }

  function selectRoof(roofId, flyTo) {
    selectedRoofId = roofId;
    roofsLayer.setStyle(styleRoofFeature);

    document.querySelectorAll(".sp-roof-card").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.roofId === roofId);
    });

    const layer = roofLayerById.get(roofId);
    if (layer) {
      if (flyTo) {
        map.fitBounds(layer.getBounds(), { maxZoom: 19, padding: [50, 50] });
      }
      layer.openPopup();
    }
  }

  function renderResults(collection) {
    const section = document.getElementById("resultsSection");
    section.hidden = false;

    const s = collection.summary;
    const yieldText =
      s.total_estimated_kwh_year >= 10_000
        ? `${(s.total_estimated_kwh_year / 1000).toFixed(1)} MWh/yr`
        : `${s.total_estimated_kwh_year.toLocaleString()} kWh/yr`;

    document.getElementById("kpiYield").textContent = yieldText;
    document.getElementById("kpiPower").textContent = `${s.total_peak_power_kwp.toFixed(1)} kWp`;
    document.getElementById("kpiNetArea").textContent = `${Math.round(
      s.total_surface_nette_m2
    ).toLocaleString()} m²`;
    document.getElementById("kpiObstacles").textContent = `-${Math.round(
      s.total_surface_obstacles_m2
    ).toLocaleString()} m² obs.`;
    document.getElementById("kpiRoofs").textContent = String(s.roof_planes_detected);
    document.getElementById("kpiHighPot").textContent = `${s.high_potential_count} ≥ 75/100`;
    document.getElementById("kpiCo2").textContent = `${(
      s.total_co2_avoided_kg_year / 1000
    ).toFixed(1)} t/yr`;
    document.getElementById("kpiAvgScore").textContent = `Avg ${s.avg_potential_score}/100`;

    document.getElementById("metaStrip").innerHTML = `
      <span><strong>MNS:</strong> ${escapeHtml(s.mns_source)}</span>
      <span><strong>Compute:</strong> ${escapeHtml(s.compute_device)}</span>
      <span><strong>Time:</strong> ${s.processing_time_sec}s</span>
    `;

    applyScoreFilter();
  }

  function applyScoreFilter() {
    if (!lastResult) return;
    const minScore = parseInt(document.getElementById("scoreFilter").value, 10) || 0;
    document.getElementById("scoreFilterVal").textContent = String(minScore);

    const filtered = lastResult.features.filter(
      (f) => (f.properties.potential_score || 0) >= minScore
    );

    roofsLayer.clearLayers();
    roofLayerById.clear();
    roofsLayer.addData({ type: "FeatureCollection", features: filtered });

    const listEl = document.getElementById("roofList");
    listEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = `<p class="sp-subtitle">${escapeHtml(t("noRoofs"))}</p>`;
      return;
    }

    filtered.forEach((f, idx) => {
      const p = f.properties;
      const card = document.createElement("div");
      card.className = "sp-roof-card" + (p.roof_id === selectedRoofId ? " is-selected" : "");
      card.dataset.roofId = p.roof_id;
      card.innerHTML = `
        <div class="sp-roof-card__top">
          <span class="sp-roof-card__title">#${idx + 1} · ${escapeHtml(
        p.building_usage || t("roofPlane")
      )}</span>
          <span class="sp-score-badge" style="background:${scoreColor(p.potential_score)}">${
        p.potential_score
      }/100</span>
        </div>
        <div class="sp-roof-card__metrics">
          <span><strong>${p.estimated_kwh_year.toLocaleString()}</strong> kWh/yr</span>
          <span>${p.surface_nette_m2} m² net</span>
          <span>${p.tilt_deg}° / ${Math.round(p.azimuth_deg)}° ${compassLabel(p.azimuth_deg)}</span>
          <span>☀ ${Math.round(p.shading_factor * 100)}%</span>
        </div>
      `;
      card.addEventListener("click", () => selectRoof(p.roof_id, true));
      listEl.appendChild(card);
    });
  }

  document.getElementById("scoreFilter").addEventListener("input", applyScoreFilter);

  // Exports
  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.getElementById("exportGeojsonBtn").addEventListener("click", () => {
    if (!lastResult) return;
    triggerDownload(
      "solar-roof-prospector-results.geojson",
      JSON.stringify(lastResult, null, 2),
      "application/geo+json"
    );
  });

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    if (!lastResult) return;
    const cols = [
      "roof_id",
      "building_id",
      "building_usage",
      "potential_score",
      "estimated_kwh_year",
      "peak_power_kwp",
      "surface_brute_m2",
      "surface_obstacles_m2",
      "surface_nette_m2",
      "tilt_deg",
      "azimuth_deg",
      "shading_factor",
      "irradiance_kwh_m2_year",
      "co2_avoided_kg_year",
    ];
    const rows = [
      cols.join(","),
      ...lastResult.features.map((f) =>
        cols
          .map((c) => {
            const v = f.properties[c] ?? "";
            const s = String(v).replace(/"/g, '""');
            return s.includes(",") ? `"${s}"` : s;
          })
          .join(",")
      ),
    ];
    triggerDownload("solar-roof-prospector-results.csv", rows.join("\n"), "text/csv;charset=utf-8;");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Initialize
  applyLanguage(currentLang);
  if (window.SBLabAuth) {
    window.SBLabAuth.init({
      apiBase: API_BASE,
      projectName: "Solar Roof Prospector",
    });
  }
})();
