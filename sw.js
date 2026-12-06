<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mosrati Express | توصيل سريع وآمن</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <link rel="stylesheet" href="https://unpkg.com/leaflet-routing-machine@latest/dist/leaflet-routing-machine.css" />

    <style>
        :root { --orange: #f37021; --black: #111111; --white: #ffffff; --grey: #f8f9fa; --dark-grey: #222; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Cairo', sans-serif; }
        body { background-color: var(--grey); color: var(--black); }
        
        header { background-color: var(--black); color: var(--white); padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 10px rgba(0,0,0,0.2); position: sticky; top: 0; z-index: 100; }
        
        .secret-trigger { display: flex; align-items: center; gap: 10px; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent; }
        .logo-img { height: 50px; width: 50px; object-fit: cover; border-radius: 50%; border: 2px solid var(--orange); background-color: var(--orange); }
        .logo-text { font-size: 20px; font-weight: 900; color: var(--white); }
        .logo-text span { color: var(--orange); }

        .header-right { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; }
        .header-phone { font-weight: 700; font-size: 18px; color: var(--orange); text-decoration: none; display: flex; align-items: center; gap: 5px; direction: ltr; }
        
        .header-buttons { display: flex; gap: 5px; }
        
        .facebook-btn { background: #1877f2; color: white; font-size: 12px; padding: 3px 10px; border-radius: 5px; cursor: pointer; display: flex; align-items: center; gap: 5px; border: none; text-decoration: none; transition: 0.3s; }
        .facebook-btn:hover { background: #0b5ed7; }

        .reclamation-btn { background: #dc3545; color: white; font-size: 12px; padding: 3px 10px; border-radius: 5px; cursor: pointer; display: flex; align-items: center; gap: 5px; border: none; transition: 0.3s; }
        .reclamation-btn:hover { background: #a71d2a; }

        .hero { background: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1920&auto=format&fit=crop') center/cover; color: var(--white); text-align: center; padding: 60px 20px; }
        .hero h1 { color: var(--orange); margin-bottom: 10px; font-size: 32px; font-weight: 900; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); }
        .hero p { font-size: 20px; font-weight: 600; }
        
        .services { padding: 40px 20px; text-align: center; background: var(--white); }
        .services h2 { margin-bottom: 30px; font-size: 28px; }
        .services-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; max-width: 900px; margin: 0 auto; }
        
        .service-card { background: var(--grey); padding: 25px 20px; border-radius: 15px; border-bottom: 4px solid var(--orange); transition: 0.3s; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); background: #fff3e0; }
        .service-card i { font-size: 40px; color: var(--orange); margin-bottom: 15px; }
        .service-card h3 { font-size: 16px; font-weight: 700; text-align: center; }

        footer { text-align: center; padding: 20px; background: var(--black); color: #888; font-size: 14px; }

        .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 9999; justify-content: center; align-items: center; backdrop-filter: blur(5px); }
        
        .modal-content { background: var(--white); padding: 25px; border-radius: 20px; width: 90%; max-width: 500px; max-height: 90vh; overflow-y: auto; position: relative; border-top: 5px solid var(--orange); }
        .close-btn { position: absolute; top: 10px; left: 15px; font-size: 30px; cursor: pointer; color: var(--dark-grey); font-weight: bold; z-index: 10;}
        
        .form-group { margin-bottom: 15px; text-align: right; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 700; font-size: 14px; color: var(--dark-grey); }
        .form-group label i { color: var(--orange); margin-left: 5px; }
        .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 12px; border: 2px solid #eee; border-radius: 10px; font-size: 16px; font-family: 'Cairo', sans-serif; background: #fafafa; transition: 0.3s;}
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--orange); outline: none; background: #fff; }
        
        .btn { background-color: var(--orange); color: var(--white); padding: 15px; font-size: 18px; font-weight: 700; border-radius: 10px; border: none; width: 100%; cursor: pointer; transition: 0.3s; display: flex; justify-content: center; align-items: center; gap: 10px; font-family: 'Cairo', sans-serif; margin-top: 10px;}
        .btn:hover { background-color: #d15d15; }
        
        .btn-gps { background-color: var(--black); color: var(--white); padding: 12px; font-size: 16px; font-weight: 700; border-radius: 10px; border: none; width: 100%; cursor: pointer; display: flex; justify-content: center; align-items: center; gap: 10px; margin-bottom: 10px; transition: 0.3s; }
        .btn-gps:hover { background-color: #333; }

        .modal-price-box { background: #fff3e0; border: 2px dashed var(--orange); padding: 10px; text-align: center; border-radius: 10px; margin-bottom: 15px; display: none; }
        .modal-price-box span { color: var(--orange); font-size: 24px; font-weight: 900; }

        .modal-map-container { height: 250px; width: 100%; border-radius: 10px; margin-bottom: 15px; border: 2px solid #ddd; display: none; z-index: 1; }
        
        .leaflet-routing-container { display: none !important; }

        .admin-row { display: flex; gap: 10px; margin-bottom: 10px; align-items: center; }
        .admin-row input[type="text"] { flex: 2; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
        .admin-row input[type="number"] { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
        .admin-row button { background: #dc3545; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; }
        .success-msg { color: green; text-align: center; display: none; margin-top: 15px; font-weight: bold; }
        
        .admin-tabs { display: flex; gap: 10px; margin-bottom: 20px; }
        .admin-tab { flex: 1; padding: 10px; text-align: center; background: #eee; cursor: pointer; border-radius: 5px; font-weight: bold; }
        .admin-tab.active { background: var(--orange); color: white; }
        .tab-content { display: none; }
        .tab-content.active { display: block; }
    </style>
</head>
<body>

    <header>
        <div class="secret-trigger" onclick="triggerAdmin()">
            <img src="logo.png" class="logo-img" alt="Mosrati Express" onerror="this.style.display='none'">
            <div class="logo-text">Mosrati <span>Express</span></div>
        </div>
        
        <div class="header-right">
            <a href="tel:+21623348531" class="header-phone">
                <i class="fas fa-phone-alt"></i> 23 348 531
            </a>
            
            <div class="header-buttons">
                <a href="https://www.facebook.com/share/1Mt1LxrL7c/" target="_blank" class="facebook-btn">
                    <i class="fab fa-facebook-f"></i> فيسبوك
                </a>
                <button class="reclamation-btn" onclick="openModal('modal-reclamation')">
                    <i class="fas fa-headset"></i> شكاوى
                </button>
            </div>
        </div>
    </header>

    <section class="hero">
        <h1>كل ما تحتاجه نوصولوهولك!</h1>
        <p>إنت تطلب... واحنا نتكفلو بالباقي</p>
    </section>

    <section class="services">
        <h2>خدماتنا</h2>
        <div class="services-grid">
            <div class="service-card" onclick="openModal('modal-moto')">
                <i class="fas fa-motorcycle"></i><h3>توصيل موتو</h3>
            </div>
            <div class="service-card" onclick="openModal('modal-taxi')">
                <i class="fas fa-taxi"></i><h3>سيارة / تاكسي</h3>
            </div>
            <div class="service-card" onclick="openModal('modal-colis')">
                <i class="fas fa-box-open"></i><h3>توصيل الطرود</h3>
            </div>
            <div class="service-card" onclick="openModal('modal-facture')">
                <i class="fas fa-file-invoice-dollar"></i><h3>خلاص الفواتير</h3>
            </div>
            <div class="service-card" onclick="openModal('modal-achat')">
                <i class="fas fa-shopping-cart"></i><h3>شيرة من محل / مغازة</h3>
            </div>
        </div>
    </section>

    <footer>
        <p>&copy; 2024 <span>Mosrati Express</span>. جميع الحقوق محفوظة.</p>
    </footer>

    <!-- التاكسي (GPS + Map + Type) -->
    <div id="modal-taxi" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-taxi')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-taxi"></i> طلب سيارة / تاكسي</h2>
            
            <button class="btn-gps" onclick="getLocation('taxi')"><i class="fas fa-location-arrow"></i> حدد موقعي (GPS)</button>
            <p style="font-size:12px; color:#777; text-align:center; margin-bottom:10px;">ولا كليكي على الخريطة، ولا أكتب العنوان بيدك.</p>
            <div id="map-taxi" class="modal-map-container"></div>

            <form onsubmit="sendWhatsApp(event, 'تاكسي سيارة')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                
                <div class="form-group">
                    <label><i class="fas fa-home"></i> منين؟ (نقطة الانطلاق)</label>
                    <!-- هنا حينا readonly باش ينجم يكتب -->
                    <input type="text" name="from" id="taxi-from" required placeholder="أكتب الحومة ولا العنوان" onchange="geocodeAddress(this, 'taxi', 'start')">
                </div>
                <div class="form-group">
                    <label><i class="fas fa-flag-checkered"></i> لوين؟ (الوجهة)</label>
                    <input type="text" name="to" id="taxi-to" required placeholder="أكتب الوجهة ولا كليكي على الخريطة" onchange="geocodeAddress(this, 'taxi', 'end')">
                </div>
                
                <div class="modal-price-box" id="taxi-price-box"><h3>السعر التقديري: <span class="amount" id="taxi-amount">0</span> دينار</h3></div>
                
                <div class="form-group"><label><i class="fas fa-clock"></i> وقتاش تحب التاكسي؟</label><input type="text" name="time" required placeholder="مثال: توة فيسع"></div>
                <button type="submit" class="btn"><i class="fab fa-whatsapp"></i> إرسال الطلب للواتساب</button>
            </form>
        </div>
    </div>

    <!-- الموتو (GPS + Map + Type) -->
    <div id="modal-moto" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-moto')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-motorcycle"></i> تاكسي موتو</h2>
            
            <button class="btn-gps" onclick="getLocation('moto')"><i class="fas fa-location-arrow"></i> حدد موقعي (GPS)</button>
            <div id="map-moto" class="modal-map-container"></div>

            <form onsubmit="sendWhatsApp(event, 'موتو')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                <div class="form-group">
                    <label><i class="fas fa-home"></i> منين؟</label>
                    <input type="text" name="from" id="moto-from" required placeholder="أكتب الحومة ولا العنوان" onchange="geocodeAddress(this, 'moto', 'start')">
                </div>
                <div class="form-group">
                    <label><i class="fas fa-flag-checkered"></i> لوين؟</label>
                    <input type="text" name="to" id="moto-to" required placeholder="أكتب الوجهة ولا كليكي على الخريطة" onchange="geocodeAddress(this, 'moto', 'end')">
                </div>
                
                <div class="modal-price-box" id="moto-price-box"><h3>السعر التقديري: <span class="amount" id="moto-amount">0</span> دينار</h3></div>
                <div class="form-group"><label><i class="fas fa-box"></i> شنوة ننقلولك؟</label><input type="text" name="details" required placeholder="شخص ولا حوايج؟"></div>
                <button type="submit" class="btn"><i class="fab fa-whatsapp"></i> إرسال الطلب للواتساب</button>
            </form>
        </div>
    </div>

    <!-- الطرود -->
    <div id="modal-colis" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-colis')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-box-open"></i> توصيل الطرود</h2>
            <form onsubmit="sendWhatsApp(event, 'طرود')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                <div class="form-group">
                    <label><i class="fas fa-map-marker-alt"></i> الولاية / الحومة</label>
                    <select name="zone" required onchange="updatePrice(this)"></select>
                </div>
                <div class="modal-price-box"><h3>السعر التقديري: <span class="amount">0</span> دينار</h3></div>
                <div class="form-group"><label><i class="fas fa-home"></i> منين ناخذو الطرد؟</label><input type="text" name="from" required placeholder="عنوان المرسل"></div>
                <div class="form-group"><label><i class="fas fa-flag-checkered"></i> لوين نوصولوه؟</label><input type="text" name="to" required placeholder="عنوان المستقبل"></div>
                <button type="submit" class="btn"><i class="fab fa-whatsapp"></i> إرسال الطلب للواتساب</button>
            </form>
        </div>
    </div>

    <!-- شيرة من محل -->
    <div id="modal-achat" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-achat')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-shopping-cart"></i> شيرة من محل / مغازة</h2>
            <form onsubmit="sendWhatsApp(event, 'شيرة من محل')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                <div class="form-group">
                    <label><i class="fas fa-map-marker-alt"></i> الولاية / الحومة</label>
                    <select name="zone" required onchange="updatePrice(this)"></select>
                </div>
                <div class="modal-price-box"><h3>السعر التقديري: <span class="amount">0</span> دينار</h3></div>
                <div class="form-group"><label><i class="fas fa-store"></i> اسم المحل</label><input type="text" name="shop" required placeholder="وين نشريو؟"></div>
                <div class="form-group"><label><i class="fas fa-shopping-basket"></i> شنوة نشريولك؟</label><textarea name="details" required rows="2" placeholder="كسكروت، ماء..."></textarea></div>
                <div class="form-group"><label><i class="fas fa-money-bill-wave"></i> قداش سعر الحوايج؟</label><input type="text" name="price_est" required placeholder="20 دينار"></div>
                <button type="submit" class="btn"><i class="fab fa-whatsapp"></i> إرسال الطلب للواتساب</button>
            </form>
        </div>
    </div>

    <!-- الفواتير -->
    <div id="modal-facture" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-facture')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-file-invoice-dollar"></i> خلاص فواتير</h2>
            <form onsubmit="sendWhatsApp(event, 'فواتير')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                <div class="form-group">
                    <label><i class="fas fa-file-invoice"></i> نوع الفاتورة</label>
                    <select name="type" required><option value="STEG">STEG</option><option value="SONEDE">SONEDE</option></select>
                </div>
                <div class="form-group"><label><i class="fas fa-map-marker-alt"></i> وين ناخذوها؟</label><input type="text" name="address" required placeholder="عنوانك"></div>
                <button type="submit" class="btn"><i class="fab fa-whatsapp"></i> إرسال الطلب</button>
            </form>
        </div>
    </div>

    <!-- الشكاوى -->
    <div id="modal-reclamation" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('modal-reclamation')">&times;</span>
            <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;"><i class="fas fa-headset"></i> شكوى</h2>
            <form onsubmit="sendWhatsApp(event, 'شكوى')">
                <div class="form-group"><label><i class="fas fa-user"></i> الاسم</label><input type="text" name="name" required placeholder="اسمك"></div>
                <div class="form-group"><label><i class="fas fa-phone"></i> رقم الهاتف</label><input type="tel" name="phone" required placeholder="رقم هاتفك"></div>
                <div class="form-group"><label><i class="fas fa-exclamation-triangle"></i> المشكل شنوة؟</label><textarea name="details" required rows="4"></textarea></div>
                <button type="submit" class="btn" style="background-color: #dc3545;"><i class="fab fa-whatsapp"></i> إرسال</button>
            </form>
        </div>
    </div>

    <!-- لوحة التحكم -->
    <div id="adminModal" class="modal">
        <div class="modal-content">
            <span class="close-btn" onclick="closeModal('adminModal')">&times;</span>
            <div id="login-section">
                <h2 style="text-align: center; color: var(--orange); margin-bottom: 20px;">تسجيل الدخول</h2>
                <div class="form-group"><label>الإيميل</label><input type="email" id="adminEmail" placeholder="mosrati60a@gmail.com"></div>
                <div class="form-group"><label>كلمة المرور</label><input type="password" id="adminPassword" placeholder="******"></div>
                <button class="btn" onclick="loginAdmin()">دخول</button>
                <p id="loginError" style="color: red; text-align: center; display: none;">بيانات خاطئة!</p>
            </div>

            <div id="admin-section" style="display: none;">
                <h2 style="text-align: center; color: var(--orange); margin-bottom: 15px;">لوحة التحكم</h2>
                
                <div class="admin-tabs">
                    <div class="admin-tab active" onclick="switchTab('zones')">الولايات</div>
                    <div class="admin-tab" onclick="switchTab('pricing')">تسعيرة التاكسي</div>
                </div>

                <div id="tab-zones" class="tab-content active">
                    <div id="zones-list" style="margin-bottom: 20px;"></div>
                    <div class="admin-row">
                        <input type="text" id="newZoneName" placeholder="اسم الولاية">
                        <input type="number" id="newZonePrice" placeholder="السعر">
                        <button onclick="addNewZone()" style="background: #28a745;">أضف</button>
                    </div>
                </div>

                <div id="tab-pricing" class="tab-content">
                    <p style="font-size:12px; color:#777; margin-bottom:10px;">هذي التسعيرة تخدم في التاكسي والموتو (GPS).</p>
                    <div class="form-group">
                        <label>سوم الفتحة (Départ) بالدينار</label>
                        <input type="number" id="adminBaseFare" step="0.5">
                    </div>
                    <div class="form-group">
                        <label>سعر الكيلومتر (Par KM) بالدينار</label>
                        <input type="number" id="adminPricePerKm" step="0.1">
                    </div>
                </div>

                <button class="btn" style="margin-top: 20px; background: #28a745;" onclick="saveAdminChanges()">حفظ التغييرات</button>
                <p class="success-msg" id="saveMsg">تم الحفظ بنجاح!</p>
            </div>
        </div>
    </div>

    <!-- ===================== SCRIPTS ===================== -->
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script src="https://unpkg.com/leaflet-routing-machine@latest/dist/leaflet-routing-machine.js"></script>
    
    <script>
        let defaultZones = [{ name: "تونس", price: 7 }, { name: "أريانة", price: 8 }, { name: "بن عروس", price: 8 }, { name: "منوبة", price: 9 }];
        
        let pricingSettings = {
            baseFare: 2.0, 
            pricePerKm: 1.5 
        };

        function openModal(modalId) {
            var modal = document.getElementById(modalId);
            if(modal) {
                modal.style.display = 'flex';
                if(modalId === 'modal-taxi') setTimeout(() => initMap('taxi'), 300);
                if(modalId === 'modal-moto') setTimeout(() => initMap('moto'), 300);
            }
        }

        function closeModal(modalId) {
            var modal = document.getElementById(modalId);
            if(modal) {
                modal.style.display = 'none';
                var priceBox = modal.querySelector('.modal-price-box');
                if(priceBox) priceBox.style.display = 'none';
            }
        }

        window.populateSelects = function(zones) {
            var selects = document.querySelectorAll('select[name="zone"]');
            selects.forEach(function(select) {
                select.innerHTML = '<option value="" data-price="0">اختر الولاية / الحومة...</option>';
                zones.forEach(function(zone) {
                    var option = document.createElement('option');
                    option.value = zone.name;
                    option.setAttribute('data-price', zone.price);
                    option.innerText = zone.name + " (" + zone.price + " دينار)";
                    select.appendChild(option);
                });
            });
        }
        window.addEventListener('DOMContentLoaded', () => populateSelects(defaultZones));

        function updatePrice(selectElement) {
            var price = selectElement.options[selectElement.selectedIndex].getAttribute('data-price');
            var form = selectElement.closest('form');
            var priceBox = form.querySelector('.modal-price-box');
            var amountSpan = form.querySelector('.amount');

            if (price > 0) {
                amountSpan.innerText = price;
                priceBox.style.display = 'block';
            } else {
                priceBox.style.display = 'none';
            }
        }

        let maps = { taxi: null, moto: null };
        let routingControls = { taxi: null, moto: null };
        let markers = { taxi: { start: null, end: null }, moto: { start: null, end: null } };
        let clickState = { taxi: 'start', moto: 'start' };

        function initMap(type) {
            let mapId = 'map-' + type;
            let container = document.getElementById(mapId);
            if(!container) return;
            
            container.style.display = 'block';

            if (maps[type]) {
                maps[type].invalidateSize();
                return;
            }

            let map = L.map(mapId).setView([36.8065, 10.1815], 12); 
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
            
            map.on('click', function(e) {
                if (clickState[type] === 'start') {
                    setMarker(type, 'start', e.latlng);
                    document.getElementById(type + '-from').value = "موقع محدد من الخريطة";
                    clickState[type] = 'end';
                } else {
                    setMarker(type, 'end', e.latlng);
                    document.getElementById(type + '-to').value = "وجهة محددة من الخريطة";
                    drawRoute(type);
                }
            });

            maps[type] = map;
            setTimeout(() => { map.invalidateSize(); }, 400);
        }

        function setMarker(type, markerType, latlng) {
            if (markers[type][markerType]) {
                maps[type].removeLayer(markers[type][markerType]);
            }
            let icon = new L.Icon.Default();
            markers[type][markerType] = L.marker(latlng, {icon: icon}).addTo(maps[type]);
        }

        function getLocation(type) {
            if (!navigator.geolocation) {
                alert("المتصفح متاعك ما يدعمش تحديد الموقع.");
                return;
            }
            
            let btn = document.querySelector(`#modal-${type} .btn-gps`);
            let originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تحديد الموقع...';

            navigator.geolocation.getCurrentPosition(
                function(position) {
                    let latlng = L.latLng(position.coords.latitude, position.coords.longitude);
                    maps[type].setView(latlng, 14);
                    setMarker(type, 'start', latlng);
                    document.getElementById(type + '-from').value = "موقعي الحالي (GPS)";
                    clickState[type] = 'end';
                    btn.innerHTML = originalText;
                },
                function(error) {
                    alert("ما نجمناش ناخذو موقعك. تأكد إنك سمحت بالـ Location.");
                    btn.innerHTML = originalText;
                },
                { enableHighAccuracy: true }
            );
        }

        // 🔥 الدالة الجديدة: تحويل النص المكتوب إلى موقع على الخريطة
        function geocodeAddress(inputElement, type, markerType) {
            let address = inputElement.value.trim();
            if (address.length < 3 || address === "موقع محدد من الخريطة" || address === "وجهة محددة من الخريطة" || address === "موقعي الحالي (GPS)") return;
            
            // باش نمنعو الطلبات الكثيرة، نستنو شوية
            inputElement.style.borderColor = "var(--orange)"; // مؤشر تحميل بسيط

            fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&countrycodes=tn&limit=1`)
            .then(response => response.json())
            .then(data => {
                if (data.length > 0) {
                    let lat = data[0].lat;
                    let lon = data[0].lon;
                    let latlng = L.latLng(lat, lon);
                    
                    maps[type].setView(latlng, 14);
                    setMarker(type, markerType, latlng);
                    inputElement.style.borderColor = "#eee"; 
                    
                    if (markers[type].start && markers[type].end) {
                        drawRoute(type);
                    } else {
                        // إذا حدد البداية، نخليو الوجهة هي اللي بعدها
                        if(markerType === 'start') clickState[type] = 'end';
                    }
                } else {
                    alert("ما لقيناش العنوان هذا. جرب تكتب اسم المدينة ولا الولاية (مثلاً: أريانة، تونس).");
                    inputElement.style.borderColor = "red";
                }
            })
            .catch(error => {
                console.error(error);
                inputElement.style.borderColor = "#eee";
            });
        }

        function drawRoute(type) {
            if (!markers[type].start || !markers[type].end) return;

            if (routingControls[type]) {
                maps[type].removeControl(routingControls[type]);
            }

            routingControls[type] = L.Routing.control({
                waypoints: [
                    markers[type].start.getLatLng(),
                    markers[type].end.getLatLng()
                ],
                router: L.Routing.osrmv1({ serviceUrl: 'https://router.project-osrm.org/route/v1' }),
                addWaypoints: false,
                draggableWaypoints: false,
                fitSelectedRoutes: true,
                show: false
            }).addTo(maps[type]);

            routingControls[type].on('routesfound', function(e) {
                let distance = e.routes[0].summary.totalDistance / 1000; 
                calculateGPSPrice(type, distance);
            });
        }

        function calculateGPSPrice(type, distance) {
            let total = pricingSettings.baseFare + (distance * pricingSettings.pricePerKm);
            total = Math.ceil(total); 

            document.getElementById(type + '-amount').innerText = total;
            document.getElementById(type + '-price-box').style.display = 'block';
        }

        function sendWhatsApp(event, serviceName) {
            event.preventDefault(); 
            var form = event.target;
            var formData = new FormData(form);
            var myPhone = "21623348531"; 
            var message = "مرحبا Mosrati Express،\n*" + serviceName + ":*\n";
            
            message += "👤 *الاسم:* " + formData.get('name') + "\n";
            message += "📞 *الهاتف:* " + formData.get('phone') + "\n";
            
            if(formData.get('zone')) {
                var price = form.querySelector('.amount') ? form.querySelector('.amount').innerText : '0';
                message += "📍 *الولاية:* " + formData.get('zone') + " (" + price + " دينار)\n";
            }
            if(formData.get('from')) message += "🏠 *منين:* " + formData.get('from') + "\n";
            if(formData.get('to')) message += "🏁 *لوين:* " + formData.get('to') + "\n";
            if(formData.get('time')) message += "⏰ *الوقت:* " + formData.get('time') + "\n";
            if(formData.get('address')) message += "🏠 *العنوان:* " + formData.get('address') + "\n";
            if(formData.get('details')) message += "📝 *التفاصيل:* " + formData.get('details') + "\n";
            
            if(serviceName === 'تاكسي سيارة' || serviceName === 'موتو') {
                let price = document.getElementById(serviceName === 'موتو' ? 'moto-amount' : 'taxi-amount').innerText;
                message += "💰 *السعر التقديري:* " + price + " دينار (حسب المسافة)\n";
            }

            window.open("https://wa.me/" + myPhone + "?text=" + encodeURIComponent(message), '_blank');
            
            form.closest('.modal').style.display = 'none';
            form.reset();
        }

        var clickCount = 0;
        var clickTimer;
        function triggerAdmin() {
            clickCount++;
            clearTimeout(clickTimer);
            clickTimer = setTimeout(function() { clickCount = 0; }, 2500); 
            if (clickCount === 5) {
                clickCount = 0; 
                document.getElementById('adminModal').style.display = 'flex';
            }
        }
    </script>

    <!-- Firebase -->
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
        import { getFirestore, collection, getDocs, doc, setDoc, deleteDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
        import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

        const firebaseConfig = {
            apiKey: "AIzaSyDktgkcprfcndIW1CFRVjhvPr5bf0AHIVM",
            authDomain: "taxi-motor-120b3.firebaseapp.com",
            databaseURL: "https://taxi-motor-120b3-default-rtdb.europe-west1.firebasedatabase.app",
            projectId: "taxi-motor-120b3",
            storageBucket: "taxi-motor-120b3.firebasestorage.app",
            messagingSenderId: "965740197595",
            appId: "1:965740197595:web:86acdfb12f44850d1d3efe",
            measurementId: "G-BTYHQ4CPMV"
        };

        const app = initializeApp(firebaseConfig);
        const db = getFirestore(app);
        const auth = getAuth(app);

        let currentZones = [];
        let editingZones = []; 

        async function loadSettings() {
            try {
                const docRef = doc(db, "settings", "pricing");
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    window.pricingSettings = docSnap.data();
                }
            } catch (error) {}
        }
        loadSettings();

        async function loadZonesFromFirebase() {
            try {
                const querySnapshot = await getDocs(collection(db, "zones"));
                let dbZones = [];
                querySnapshot.forEach((doc) => {
                    dbZones.push({ id: doc.id, ...doc.data() });
                });
                if (dbZones.length > 0) {
                    window.populateSelects(dbZones); 
                }
            } catch (error) {}
        }
        loadZonesFromFirebase();

        window.switchTab = function(tabName) {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            event.target.classList.add('active');
            document.getElementById('tab-' + tabName).classList.add('active');
        }

        window.loginAdmin = async function() {
            let email = document.getElementById('adminEmail').value;
            let pass = document.getElementById('adminPassword').value;
            
            try {
                await signInWithEmailAndPassword(auth, email, pass);
                document.getElementById('login-section').style.display = 'none';
                document.getElementById('admin-section').style.display = 'block';
                
                const querySnapshot = await getDocs(collection(db, "zones"));
                currentZones = [];
                querySnapshot.forEach((doc) => {
                    currentZones.push({ id: doc.id, ...doc.data() });
                });
                if(currentZones.length === 0){
                    currentZones = [{name:"تونس", price:7}, {name:"أريانة", price:8}, {name:"بن عروس", price:8}, {name:"منوبة", price:9}];
                }
                editingZones = JSON.parse(JSON.stringify(currentZones)); 
                renderAdminList();

                const docRef = doc(db, "settings", "pricing");
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    document.getElementById('adminBaseFare').value = docSnap.data().baseFare;
                    document.getElementById('adminPricePerKm').value = docSnap.data().pricePerKm;
                } else {
                    document.getElementById('adminBaseFare').value = 2.0;
                    document.getElementById('adminPricePerKm').value = 1.5;
                }

            } catch (error) {
                document.getElementById('loginError').style.display = 'block';
            }
        }

        function renderAdminList() {
            let list = document.getElementById('zones-list');
            list.innerHTML = '';
            editingZones.forEach((zone, index) => {
                let row = document.createElement('div');
                row.className = 'admin-row';
                row.innerHTML = `
                    <input type="text" value="${zone.name}" onchange="editingZones[${index}].name = this.value">
                    <input type="number" value="${zone.price}" onchange="editingZones[${index}].price = this.value">
                    <button onclick="deleteZone(${index})"><i class="fas fa-trash"></i></button>
                `;
                list.appendChild(row);
            });
        }

        window.deleteZone = function(index) {
            if(confirm('واش تحب تحذف؟')) {
                editingZones.splice(index, 1);
                renderAdminList();
            }
        }

        window.addNewZone = function() {
            let name = document.getElementById('newZoneName').value;
            let price = document.getElementById('newZonePrice').value;
            if (name && price) {
                editingZones.push({ name: name, price: parseInt(price) });
                document.getElementById('newZoneName').value = '';
                document.getElementById('newZonePrice').value = '';
                renderAdminList();
            }
        }

        window.saveAdminChanges = async function() {
            try {
                const querySnapshot = await getDocs(collection(db, "zones"));
                for (const document of querySnapshot.docs) {
                    await deleteDoc(doc(db, "zones", document.id));
                }
                for (let i = 0; i < editingZones.length; i++) {
                    await setDoc(doc(collection(db, "zones")), {
                        name: editingZones[i].name,
                        price: editingZones[i].price
                    });
                }
                window.populateSelects(editingZones);

                let base = parseFloat(document.getElementById('adminBaseFare').value);
                let perKm = parseFloat(document.getElementById('adminPricePerKm').value);
                
                await setDoc(doc(db, "settings", "pricing"), {
                    baseFare: base,
                    pricePerKm: perKm
                });

                window.pricingSettings.baseFare = base;
                window.pricingSettings.pricePerKm = perKm;

                let msg = document.getElementById('saveMsg');
                msg.style.display = 'block';
                setTimeout(() => { msg.style.display = 'none'; }, 3000);
            } catch (error) {
                alert("فما مشكل في الاتصال بـ Firebase. تأكد من الـ Rules.");
            }
        }
    </script>
</body>
</html>
